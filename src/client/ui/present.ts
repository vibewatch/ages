import type { Chapter } from '../../shared/data/chapters.ts';
import { EVENT, hasStory } from '../../shared/data/events.ts';
import { tr } from '../../shared/data/i18n.ts';
import { JOURNEYS, type Journey } from '../../shared/data/corpus.ts';
import { EPISODE } from '../../shared/data/episodes/index.ts';
import type { Episode, HistEvent, Year } from '../../shared/data/types.ts';
import { chapterPlaylist, cleanItems, cleanTitle, encodePlaylist, isPlaylist, MAX_ITEMS, move, PlaylistSlots, type PlayItem, type PlayKind, type Playlist } from '../../shared/lib/playlist.ts';
import { formatYear } from '../../shared/lib/timeline.ts';
import { lang, t } from '../lib/i18n.ts';
import { load, save } from '../lib/storage.ts';
import { ModalFocus, fill, h, icon, iconBtn } from './dom.ts';

const journey = (id: string): Journey | undefined => JOURNEYS.find(j => j.id === id);
const span = (s: [Year, Year]): string => s[0] === s[1] ? formatYear(s[0], lang) : `${formatYear(s[0], lang)} – ${formatYear(s[1], lang)}`;
const itemTitle = (x: PlayItem): string => tr(x.k === 'e' ? EVENT.get(x.id)?.title : x.k === 'p' ? EPISODE.get(x.id)?.title : journey(x.id)?.title, lang);
const itemSub = (x: PlayItem): string => {
  if (x.k === 'e') { const e = EVENT.get(x.id); return e ? formatYear(e.year, lang) + (hasStory(e) ? ' · ▶' : '') : ''; }
  if (x.k === 'p') { const ep = EPISODE.get(x.id); return ep ? `${t('pEpisode')} · ${span(ep.span)}` : ''; }
  const j = journey(x.id);
  return j ? `${t('pJourney')} · ${tr(j.span, lang)}` : '';
};

/** The shareable address of a playlist. */
function playlistUrl(p: Playlist): string {
  const u = new URL(location.href);
  u.searchParams.delete('lowfx');
  const q = new URLSearchParams({ show: encodePlaylist(p.items) });
  if (p.title) q.set('st', p.title);
  q.set('lang', lang);
  // (the items' ~ stays as it is: escaped it takes three characters each, and a long list makes a dense QR code)
  u.hash = q.toString().replace(/%7E/g, '~');
  return u.href;
}

const off = (b: HTMLButtonElement, disabled: boolean): HTMLButtonElement => { b.disabled = disabled; return b; };

/** Where the last presentation stopped: the list (its link form) and the item on show. */
interface PresentAt { key: string; i: number }
const isPresentAt = (v: unknown): v is PresentAt => !!v && typeof v === 'object' && typeof (v as PresentAt).key === 'string' && Number.isInteger((v as PresentAt).i);
/** The item a presentation of this list stopped at part-way, to go on from (0: start at the beginning — also when it
 * stopped on the last item, the lesson done). */
function resumeAt(p: Playlist): number {
  const at = load<PresentAt | null>('presentAt', null, isPresentAt);
  return at && at.key === encodePlaylist(p.items) && at.i > 0 && at.i < p.items.length - 1 ? at.i : 0;
}

/**
 * 课堂演示 — the teacher's playlist, a dialog: events (added from their card, or a whole chapter at once) and journeys in
 * the order they will be shown, with a title; start presenting, copy the link, or clear it. Saved on the device.
 */
export class ClassroomView {
  readonly el: HTMLElement;
  private box: HTMLElement;
  readonly focus: ModalFocus;
  /** the teacher's own playlist (saved) and one opened from a link (never saved over it unless kept) */
  private slots: PlaylistSlots;
  private msg = '';
  /** "Save as my list" was pressed and would drop items of the teacher's own list: the dialog asks before replacing it */
  private asking = false;
  /** a chapter made into a playlist that would drop items of the teacher's own list: the dialog asks before replacing it */
  private chapter: Playlist | null = null;
  /** the list just cleared, until it is put back or the dialog closes */
  private cleared: Playlist | null = null;
  /** presents a list, from item `at` */
  onPresent: (p: Playlist, at?: number) => void = () => {};

  constructor() {
    const own = load<Playlist>('playlist', { title: '', items: [] }, isPlaylist);
    this.slots = new PlaylistSlots({ title: cleanTitle(own.title), items: cleanItems(own.items) });
    this.box = h('div', { class: 'modal-box classroom' });
    this.el = h('div', { class: 'modal', hidden: true, role: 'dialog', 'aria-modal': 'true', 'data-testid': 'classroom', 'aria-label': t('pTitle'), onclick: (e: Event) => { if (e.target === this.el) this.toggle(false); } }, this.box);
    this.focus = new ModalFocus(this.el);
  }

  get open(): boolean { return !this.el.hidden; }
  toggle(on = this.el.hidden): void {
    if (on === this.open) return;
    this.el.hidden = !on;
    if (on) { this.msg = ''; this.asking = false; this.chapter = null; this.cleared = null; this.render(); this.focus.opened(); } else this.focus.closed();
  }

  /** the playlist on show: the teacher's own, or one opened from a link */
  get list(): Playlist { return this.slots.list; }
  private get shared(): boolean { return !!this.slots.shared; }
  private edit(p: Playlist): void { const keep = this.slots.edit(p); if (keep) save('playlist', keep); }
  // (an edit of the list on show takes back a pending "Save as my list?" question: it was about the list before the edit)
  private set(items: PlayItem[], title = this.list.title): void { this.asking = false; this.chapter = null; this.cleared = null; this.edit({ title: cleanTitle(title), items: cleanItems(items) }); this.render(); }

  // (a card's 课堂 button, a journey's and an episode's add to the teacher's own list, even while a list opened from a
  // link is held for the dialog: that one is only changed in the dialog, where it is on show)
  private hasItem(k: PlayKind, id: string): boolean { return this.slots.own.items.some(x => x.k === k && x.id === id); }
  private setOwn(items: PlayItem[]): void { this.chapter = null; save('playlist', this.slots.editOwn({ title: this.slots.own.title, items: cleanItems(items) })); this.render(); }
  /** Adds an item to the teacher's own list (or takes it out again); false when the list is full. */
  private toggleItem(k: PlayKind, id: string): boolean {
    const items = this.slots.own.items;
    if (this.hasItem(k, id)) { this.setOwn(items.filter(x => !(x.k === k && x.id === id))); return true; }
    if (items.length >= MAX_ITEMS) return false;
    this.setOwn([...items, { k, id }]);
    return true;
  }
  /** Whether an event is in the teacher's own list. */
  has(e: HistEvent): boolean { return this.hasItem('e', e.id); }
  /** Adds an event to the teacher's own list (or takes it out again); false when the list is full. */
  toggleEvent(e: HistEvent): boolean { return this.toggleItem('e', e.id); }
  /** Whether a journey is in the teacher's own list. */
  hasJourney(j: Journey): boolean { return this.hasItem('j', j.id); }
  /** Adds a journey to the teacher's own list (or takes it out again); false when the list is full. */
  toggleJourney(j: Journey): boolean { return this.toggleItem('j', j.id); }
  /** Whether an episode is in the teacher's own list. */
  hasEpisode(ep: Episode): boolean { return this.hasItem('p', ep.id); }
  /** Adds an episode to the teacher's own list (or takes it out again); false when the list is full. */
  toggleEpisode(ep: Episode): boolean { return this.toggleItem('p', ep.id); }
  /**
   * Replaces the teacher's own list with a chapter's events to know — after asking, when that would take items out of
   * it (like "Save as my list"). Opens the dialog.
   */
  fromChapter(c: Chapter): void {
    const p = chapterPlaylist(c, t('pChapterTitle', { n: c.n, t: tr(c.title, lang) }));
    this.toggle(true);
    if (this.slots.replaceLoses(p) > 0) {
      this.chapter = p;
      this.render();
      this.box.querySelector<HTMLElement>('[data-act=present-chapter-yes]')?.focus({ preventScroll: true });
      return;
    }
    this.replace(p);
  }
  private replace(p: Playlist): void {
    this.chapter = null;
    save('playlist', this.slots.replaceOwn(p));
    this.render();
  }
  /** The chapter question answered: replace the list, or keep it as it was. */
  private answerChapter(yes: boolean): void {
    const p = this.chapter;
    if (yes && p) this.replace(p); else { this.chapter = null; this.render(); }
    this.box.querySelector<HTMLElement>(yes ? '[data-testid=classroom-title]' : '[data-act=present]:not(:disabled)')?.focus({ preventScroll: true });
  }
  /** A playlist opened from a link: shown and presented as it is; saved over the teacher's own only if they keep it. */
  loadShared(p: Playlist): void {
    this.asking = false;
    this.slots.openShared({ title: cleanTitle(p.title), items: cleanItems(p.items) });
  }

  /** Keeps the shared list as the teacher's own — after asking, when that would take items out of their own list. */
  private keep(sure: boolean): void {
    if (!sure && this.slots.keepLoses() > 0) { this.ask(true); return; }
    this.asking = false;
    const p = this.slots.keep();
    if (p) save('playlist', p);
    this.render();
    this.box.querySelector<HTMLElement>('[data-testid=classroom-title]')?.focus({ preventScroll: true });
  }

  /** Shows (or takes back) the question before keeping; keyboard focus moves to the answer that is now on show. */
  private ask(on: boolean): void {
    this.asking = on;
    this.render();
    this.box.querySelector<HTMLElement>(on ? '[data-act=present-keep-yes]' : '[data-act=present-keep]')?.focus({ preventScroll: true });
  }

  render(): void {
    if (!this.open) return;
    // the question only stands while there is a shared list whose keeping would still drop some of the teacher's items
    if (this.asking && (!this.shared || this.slots.keepLoses() === 0)) this.asking = false;
    this.el.setAttribute('aria-label', t('pTitle'));
    const items = this.list.items;
    const at = resumeAt(this.list);
    const title = h('input', { type: 'text', class: 'cr-title', 'data-testid': 'classroom-title', maxlength: '60', placeholder: t('pTitlePh'), 'aria-label': t('pTitlePh') }) as HTMLInputElement;
    title.value = this.list.title;
    title.addEventListener('change', () => this.edit({ ...this.list, title: cleanTitle(title.value) }));
    const msg = h('p', { class: 'cr-msg', 'aria-live': 'polite', text: this.msg });
    fill(this.box,
      h('header', { class: 'rp-head' },
        h('div', {}, h('h2', { text: t('pTitle') }), h('small', { text: t('pSub') })),
        iconBtn('close', t('close'), () => this.toggle(false))),
      // a chapter would replace the teacher's own list and drop some of its items: asked first
      this.chapter ? h('div', { class: 'cr-shared', 'data-testid': 'classroom-chapter' },
        h('p', { text: t('pChapterAsk', { n: this.slots.replaceLoses(this.chapter), t: this.chapter.title }) }),
        h('div', { class: 'cr-shared-acts' },
          h('button', { type: 'button', class: 'btn primary', 'data-act': 'present-chapter-yes', text: t('pReplace'), onclick: () => this.answerChapter(true) }),
          h('button', { type: 'button', class: 'btn ghost', 'data-act': 'present-chapter-no', text: t('pKeepNo'), onclick: () => this.answerChapter(false) })))
      : this.shared ? h('div', { class: 'cr-shared', 'data-testid': 'classroom-shared' },
        // keeping would drop items the teacher had added to their own list: the notice turns into a question first
        h('p', { text: this.asking ? t('pKeepAsk', { n: this.slots.keepLoses() }) : t('pShared') }),
        this.asking
          ? h('div', { class: 'cr-shared-acts' },
            h('button', { type: 'button', class: 'btn primary', 'data-act': 'present-keep-yes', text: t('pReplace'), onclick: () => this.keep(true) }),
            h('button', { type: 'button', class: 'btn ghost', 'data-act': 'present-keep-no', text: t('pKeepNo'), onclick: () => this.ask(false) }))
          : h('div', { class: 'cr-shared-acts' },
            h('button', { type: 'button', class: 'btn', 'data-act': 'present-keep', text: t('pKeep'), onclick: () => this.keep(false) }),
            h('button', { type: 'button', class: 'btn ghost', 'data-act': 'present-own', text: t('pMine'), onclick: () => { this.slots.dropShared(); this.render(); } }))) : null,
      title,
      items.length
        ? h('ol', { class: 'cr-list', 'data-testid': 'classroom-list' }, ...items.map((x, i) => h('li', {},
          h('i', { text: String(i + 1) }),
          h('span', {}, h('b', { text: itemTitle(x) }), h('small', { text: itemSub(x) })),
          off(iconBtn('up', t('pUp'), () => { this.set(move(items, i, -1)); this.refocus(Math.max(0, i - 1), 'cr-up'); }, 'cr-up'), i === 0),
          off(iconBtn('down', t('pDown'), () => { this.set(move(items, i, 1)); this.refocus(Math.min(items.length - 1, i + 1), 'cr-down'); }, 'cr-down'), i === items.length - 1),
          iconBtn('close', t('pRemove'), () => { this.set(items.filter((_, k) => k !== i)); this.refocus(Math.min(i, items.length - 2), 'cr-rm'); }, 'cr-rm'))))
        : h('p', { class: 'cr-empty', text: t('pEmpty') }),
      h('div', { class: 'rp-acts' },
        // a presentation of this list that ended part-way (Esc, a clicker's key, a reload) goes on where it stopped
        h('button', { type: 'button', class: 'btn primary', 'data-act': 'present', disabled: !items.length, onclick: () => { this.toggle(false); this.onPresent(this.list, at); } },
          icon('play'), h('span', { text: at ? t('pResume', { n: at + 1 }) : t('pStart') })),
        at ? h('button', { type: 'button', class: 'btn', 'data-act': 'present-restart', onclick: () => { this.toggle(false); this.onPresent(this.list, 0); } , text: t('pRestart') }) : null,
        h('button', { type: 'button', class: 'btn', 'data-act': 'present-link', disabled: !items.length, text: t('pLink'), onclick: () => void this.copy(msg) }),
        // clearing is one press, so it can be taken back while the dialog stays open
        items.length ? h('button', { type: 'button', class: 'btn ghost', 'data-act': 'present-clear', text: t('pClear'), onclick: () => this.clear() })
          : this.cleared ? h('button', { type: 'button', class: 'btn ghost', 'data-act': 'present-unclear', text: t('pUndoClear'), onclick: () => this.unclear() }) : null),
      msg,
      h('p', { class: 'rp-note', text: t('pKeys') }));
  }

  /** The list was rebuilt under the button pressed: focus follows the item (moved up or down) to the same button, or
   * goes to the next one's remove button (the title, once the list is empty). */
  private refocus(i: number, cls: string): void {
    const row = this.box.querySelectorAll('.cr-list > li')[i];
    // (an item moved to the top or the bottom: its arrow that way is off, so focus takes the other one)
    const other = cls === 'cr-up' ? 'cr-down' : cls === 'cr-down' ? 'cr-up' : cls;
    (row?.querySelector<HTMLElement>(`.${cls}:not(:disabled)`) ?? row?.querySelector<HTMLElement>(`.${other}:not(:disabled)`)
      ?? this.box.querySelector<HTMLElement>('.cr-title'))?.focus({ preventScroll: true });
  }

  private clear(): void {
    const was = this.list;
    this.set([], '');
    this.cleared = was;
    this.render();
    this.box.querySelector<HTMLElement>('[data-act=present-unclear]')?.focus({ preventScroll: true });
  }
  private unclear(): void {
    const p = this.cleared;
    if (!p) return;
    this.set(p.items, p.title);
    this.box.querySelector<HTMLElement>('[data-act=present-clear]')?.focus({ preventScroll: true });
  }

  private async copy(msg: HTMLElement): Promise<void> {
    const url = playlistUrl(this.list);
    try { await navigator.clipboard.writeText(url); this.msg = t('pCopied'); } catch { this.msg = url; }
    msg.textContent = this.msg;
  }
}

interface PresenterHooks {
  /** shows an event on the map (year, camera, its model), without the card */
  event: (e: HistEvent) => void;
  play: (e: HistEvent) => void;
  journey: (j: Journey) => void;
  /** shows an episode's map: its year (`year`, else its first map state) and its frame */
  episode: (ep: Episode, year?: Year) => void;
  /** opens (or closes again) the event's card — or the episode's reading — over the presentation; `wiki`: the event's
   * Wikipedia article */
  info: (x: HistEvent | Episode, wiki: boolean) => void;
  exit: () => void;
}

/**
 * Presentation mode: the map full screen for a projector, one playlist item at a time with a large caption, stepped with
 * the arrow keys, Page Up / Down (a clicker) or the on-screen buttons; P or Enter plays the event's story.
 */
export class Presenter {
  readonly el: HTMLElement;
  private list: Playlist = { title: '', items: [] };
  private i = 0;
  /** the episode on show: which of its map states (before / after…) */
  private mapAt = 0;
  on = false;
  /** the screen blacked out (B or ., a clicker's blank-screen key), over everything; any key or a click brings it back */
  readonly shade: HTMLElement;

  constructor(private hooks: PresenterHooks) {
    this.el = h('section', { class: 'present', hidden: true, 'data-testid': 'presenter', role: 'region', 'aria-label': t('pTitle') });
    this.shade = h('div', { class: 'pr-black', hidden: true, 'data-testid': 'presenter-black', onclick: () => this.blank(false) });
  }

  get black(): boolean { return !this.shade.hidden; }
  blank(on = !this.black): void { this.shade.hidden = !(on && this.on); }

  get index(): number { return this.i; }
  get item(): PlayItem | undefined { return this.list.items[this.i]; }

  start(p: Playlist, at = 0): void {
    if (!p.items.length) return;
    this.list = p;
    this.on = true;
    this.el.hidden = false;
    this.go(at);
  }

  stop(): void {
    if (!this.on) return;
    this.on = false;
    this.blank(false);
    this.el.hidden = true;
    this.hooks.exit();
  }

  step(dir: 1 | -1): void { this.go(this.i + dir); }
  /** to the first item, or the last */
  end(last: boolean): void { this.go(last ? this.list.items.length - 1 : 0); }

  go(i: number): void {
    if (!this.on) return;
    this.blank(false);
    this.i = Math.max(0, Math.min(this.list.items.length - 1, i));
    // (remembered, so a presentation left by mistake — or the page reloaded — goes on from here)
    save('presentAt', { key: encodePlaylist(this.list.items), i: this.i } satisfies PresentAt);
    const x = this.item!;
    if (x.k === 'e') { const e = EVENT.get(x.id); if (e) this.hooks.event(e); }
    else if (x.k === 'p') { const ep = EPISODE.get(x.id); if (ep) this.hooks.episode(ep); }
    else { const j = journey(x.id); if (j) this.hooks.journey(j); }
    this.mapAt = 0;
    this.render();
  }

  /** Plays the current event's story, if it has one. */
  play(): void {
    const x = this.item;
    const e = x?.k === 'e' ? EVENT.get(x.id) : undefined;
    if (e && hasStory(e)) this.hooks.play(e);
  }

  /** The current event's card (I) or its Wikipedia article (W), or the episode's reading (I), over the presentation. */
  info(wiki = false): void {
    const x = this.item;
    const it = x?.k === 'e' ? EVENT.get(x.id) : x?.k === 'p' && !wiki ? EPISODE.get(x.id) : undefined;
    if (this.on && it) this.hooks.info(it, wiki);
  }

  render(): void {
    if (!this.on) return;
    this.el.setAttribute('aria-label', t('pTitle'));
    const L = lang, x = this.item!, n = this.list.items.length;
    const e = x.k === 'e' ? EVENT.get(x.id) : undefined;
    const j = x.k === 'j' ? journey(x.id) : undefined;
    const ep = x.k === 'p' ? EPISODE.get(x.id) : undefined;
    // an episode: its question under the title, and its map states (before / after…) to switch between
    const maps = ep && ep.maps.length > 1 ? h('div', { class: 'pr-maps', role: 'group', 'aria-label': t('epMap') }, ...ep.maps.map((m, k) => h('button', {
      type: 'button', class: 'btn' + (k === this.mapAt ? ' on' : ''), 'aria-pressed': String(k === this.mapAt), text: tr(m.label, L),
      onclick: () => { this.mapAt = k; this.hooks.episode(ep, m.year); this.render(); },
    }))) : null;
    fill(this.el,
      h('div', { class: 'pr-top' },
        h('span', { class: 'pr-list', text: this.list.title || t('pTitle') }),
        h('span', { class: 'pr-n', 'data-testid': 'presenter-n', text: `${this.i + 1} / ${n}` })),
      h('p', { class: 'pr-y', text: e ? formatYear(e.year, L) : j ? tr(j.span, L) : ep ? `${t('pEpisode')} · ${span(ep.span)}` : '' }),
      h('h2', { class: 'pr-t', text: e ? tr(e.title, L) : j ? tr(j.title, L) : ep ? tr(ep.title, L) : '' }),
      e ? h('p', { class: 'pr-sum', text: tr(e.summary, L) }) : ep ? h('p', { class: 'pr-sum pr-q', text: tr(ep.question, L) }) : null,
      maps,
      h('div', { class: 'pr-ctl' },
        iconBtn('prev', t('prev'), () => this.step(-1), 'pr-prev'),
        e && hasStory(e) ? h('button', { type: 'button', class: 'btn primary pr-play', 'data-act': 'present-play', onclick: () => this.play() }, icon('play'), h('span', { text: t('pPlay') })) : null,
        iconBtn('next', t('next'), () => this.step(1), 'pr-next'),
        e || ep ? h('button', { type: 'button', class: 'btn pr-info', 'data-act': 'present-info', 'aria-keyshortcuts': 'I', text: t('pInfo'), onclick: () => this.info() }) : null,
        h('button', { type: 'button', class: 'btn ghost pr-exit', 'data-act': 'present-exit', text: t('pExit'), onclick: () => this.stop() })),
      h('i', { class: 'pr-bar', 'aria-hidden': 'true' }, h('b', { style: `width:${((this.i + 1) / n) * 100}%` })));
    (this.el.querySelector<HTMLElement>('.pr-next') ?? this.el).focus({ preventScroll: true });
  }
}
