import { ERAS } from '../../shared/data/eras.ts';
import { EPISODE, EPISODES, THEME, beatsOf, eraEpisodes, refsOf } from '../../shared/data/episodes/index.ts';
import { EVENT, hasStory } from '../../shared/data/events.ts';
import { tr } from '../../shared/data/i18n.ts';
import type { Episode, EpisodeBeat, HistEvent, Year } from '../../shared/data/types.ts';
import { formatYear } from '../../shared/lib/timeline.ts';
import { inkVars } from '../lib/contrast.ts';
import { lang, t, type Key } from '../lib/i18n.ts';
import { fill, h, iconBtn, langBtn } from './dom.ts';
import { bookShort } from './lesson.ts';

interface EpisodeHooks {
  /** the map's year (borders only: the camera stays) */
  year: (y: Year) => void;
  /** frames the episode once on opening */
  frame: (at: [number, number, number] | null, events: HistEvent[]) => void;
  open: (e: HistEvent) => void;
  play: (e: HistEvent) => void;
  person: (id: string) => void;
  /** opened (`id`) or closed (null) */
  change: (id: string | null) => void;
  /** the event being read changed (the numbered pins follow) */
  moved: () => void;
  /** 加入演示: puts the episode in the classroom playlist (or takes it out); whether it is in it now */
  present?: (ep: Episode) => boolean;
  inShow?: (ep: Episode) => boolean;
}

const SPAN = (s: [Year, Year]) => s[0] === s[1] ? formatYear(s[0], lang) : `${formatYear(s[0], lang)} – ${formatYear(s[1], lang)}`;
/** the span in the episode's head: where it must wrap, it wraps after the dash, never inside a year (2024 | 年) */
const spanNodes = (s: [Year, Year]): (HTMLElement | string)[] => s[0] === s[1]
  ? [h('span', { class: 'nw', text: formatYear(s[0], lang) })]
  : [h('span', { class: 'nw', text: `${formatYear(s[0], lang)} –` }), ' ', h('span', { class: 'nw', text: formatYear(s[1], lang) })];

/** a reader scrolling past several paragraphs does not flick the borders at each: the map's year waits this long (ms) */
const YEAR_DELAY = 260;
/** after a language switch, the scroll it causes settles for this long (ms) without marking a new event */
const RELABEL_HOLD = 500;
/** the reading line: this share of the text's height down, at most READ_MAX px */
const READ_AT = 0.34, READ_MAX = 220;
/** within this many px of the bottom, the last paragraph is the one being read */
const END_SLACK = 4;

/**
 * The episode page (docs/design/episodes.md), a view of the column: one question, read as background → course →
 * impact, on a map that holds still. Its events are numbered on the map in teaching order and in the text; the paragraph
 * being read marks its first event and, where it says so, sets the map's year. Then the sources, the answer, the people
 * and terms, the events, a short check, and the episodes before and after.
 */
export class EpisodeView {
  readonly el: HTMLElement;
  private head: HTMLElement;
  private body: HTMLElement;
  private nav: HTMLElement;
  private ep: Episode | null = null;
  /** the answer picked for each check (by its index) */
  private picked = new Map<number, number>();
  // reading: which paragraph is read, the event it marks, and the map's year it sets
  /** the event being read (marked on the map) */
  current: string | null = null;
  /** the paragraph last marked as read (-1: none yet) */
  private lastP = -1;
  /** until this time a paragraph change does not mark its first event (the scroll a re-render causes settles) */
  private holdMark = 0;
  /** the map's year the reading asked for (null: none yet) */
  private mapYear: Year | null = null;
  /** a year change waiting out YEAR_DELAY */
  private yearTimer = 0;
  /** the frame a scroll's `track` waits for (0: none queued) */
  private scrollQ = 0;

  constructor(private hooks: EpisodeHooks) {
    this.head = h('header', { class: 'view-head ep-head' });
    this.body = h('div', { class: 'view-body ep-body' });
    this.nav = h('nav', { class: 'ep-nav' });
    this.el = h('article', { class: 'episode', hidden: true, 'data-testid': 'episode' }, this.head, this.body, this.nav);
    this.body.addEventListener('scroll', () => { this.scrollQ ||= requestAnimationFrame(() => { this.scrollQ = 0; this.track(); }); }, { passive: true });
  }

  get open(): boolean { return !this.el.hidden; }
  get id(): string | null { return this.open ? this.ep?.id ?? null : null; }
  get episode(): Episode | null { return this.open ? this.ep : null; }

  start(ep: Episode): void {
    const same = this.ep?.id === ep.id && this.open;
    // (a keyboard user moving on from inside the page keeps their place: focus goes to the new title)
    const hadFocus = this.el.contains(document.activeElement);
    this.ep = ep;
    this.picked.clear();
    this.current = null;
    this.lastP = -1;
    this.holdMark = 0;
    this.mapYear = null;
    this.render();
    this.el.hidden = false;
    this.body.scrollTop = 0;
    if (!same) this.hooks.frame(ep.at ?? null, ep.events.map(id => EVENT.get(id)!).filter(Boolean));
    this.setYear(this.yearAt(0), true);
    this.hooks.change(ep.id);
    // (the column lays the view out once it is on top of the stack)
    requestAnimationFrame(() => this.track());
    if (hadFocus) this.head.querySelector<HTMLElement>('.ep-title')?.focus({ preventScroll: true });
  }

  stop(): void {
    if (this.el.hidden) return;
    clearTimeout(this.yearTimer);
    this.el.hidden = true;
    this.current = null;
    this.hooks.change(null);
  }

  /** Covered (a card opened over it): a year change still waiting from the reader's scroll does not move the card's map. */
  hold(): void { clearTimeout(this.yearTimer); }

  /** Back on top (a card opened over it moved the map to its own year): the map returns to the reading's year. */
  resync(year: Year): void {
    if (!this.open || this.mapYear == null || year === this.mapYear) return;
    clearTimeout(this.yearTimer);
    this.hooks.year(this.mapYear);
    this.paintMaps();
  }

  relabel(): void {
    if (!this.open) return;
    const top = this.body.scrollTop;
    // (only focus inside the page is put back, on the same kind of control: a text link and the events list share
    // `data-ev`, a map button has `data-i`)
    const f = document.activeElement as HTMLElement | null;
    const refocus = !f || !this.el.contains(f) ? null
      : f.dataset.ev ? `.${f.classList.contains('ep-ev') ? 'ep-ev' : 'ep-ref'}[data-ev="${f.dataset.ev}"]`
      : f.classList.contains('ep-map') && f.dataset.i != null ? `.ep-map[data-i="${f.dataset.i}"]` : null;
    const at = this.lastP, marked = this.current;
    const answered = !!this.body.querySelector<HTMLDetailsElement>('.ep-ans')?.open;
    this.render();
    if (answered) this.body.querySelector<HTMLDetailsElement>('.ep-ans')!.open = true;
    this.body.scrollTop = top;
    // the paragraph being read stays at the reading line in the new language (the text reflows), and keeps the event
    // the reader marked
    const p = at >= 0 ? this.body.querySelectorAll<HTMLElement>('.ep-p')[at] : undefined;
    if (p) {
      const box = this.body.getBoundingClientRect();
      this.body.scrollTop += p.getBoundingClientRect().top - (box.top + this.readingLine(box) - 8);
      p.classList.add('cur');
    }
    this.track(false);
    if (marked) this.mark(marked);
    // (setting scrollTop fires a scroll a frame later, and the new language's text may still reflow: that is the
    // reader's place settling, not reading on, so it keeps the marked event)
    this.holdMark = performance.now() + RELABEL_HOLD;
    if (refocus) this.el.querySelector<HTMLElement>(refocus)?.focus({ preventScroll: true });
  }

  // ------------------------------------------------------------------------------------------------ reading

  /** The map's year for paragraph `i`: the last year set at or before it, else the episode's first map. */
  private yearAt(i: number): Year {
    const beats = beatsOf(this.ep!);
    for (let k = Math.min(i, beats.length - 1); k >= 0; k--) if (beats[k].year != null) return beats[k].year!;
    return this.ep!.maps[0].year;
  }

  private setYear(y: Year, now = false): void {
    if (y === this.mapYear) return;
    this.mapYear = y;
    clearTimeout(this.yearTimer);
    const go = () => { this.hooks.year(y); this.paintMaps(); };
    if (now) go(); else this.yearTimer = window.setTimeout(go, YEAR_DELAY);
  }

  /**
   * The paragraph at the reading line (a third down the page) is the one being read; a new one marks its first event
   * (`mark` false: only note which it is, keeping the event the reader marked — after a language switch).
   */
  private track(mark = true): void {
    if (!this.ep) return;
    const ps = [...this.body.querySelectorAll<HTMLElement>('.ep-p')];
    if (!ps.length || !this.body.clientHeight) return;
    const box = this.body.getBoundingClientRect();
    const line = box.top + this.readingLine(box);
    let at = 0;
    for (const [i, p] of ps.entries()) if (p.getBoundingClientRect().top <= line) at = i;
    // at the very end, the last paragraph
    if (this.body.scrollTop + this.body.clientHeight >= this.body.scrollHeight - END_SLACK) at = Math.max(at, ps.length - 1);
    // past the reading into the sources and checks: the last paragraph stays the one read
    const was = this.body.querySelector('.ep-p.cur');
    if (was !== ps[at]) {
      was?.classList.remove('cur');
      ps[at].classList.add('cur');
      // (a new paragraph marks its first event; the same one, re-rendered, keeps the event the reader marked)
      const first = at === this.lastP || !mark || performance.now() < this.holdMark ? null : refsOf(tr(beatsOf(this.ep)[at].text, lang))[0]?.id ?? null;
      this.lastP = at;
      if (first) this.mark(first);
    }
    this.setYear(this.yearAt(at));
  }

  /** The reading line, from the top of the text: a third down, at most READ_MAX px. */
  private readingLine(box: DOMRect): number { return Math.min(box.height * READ_AT, READ_MAX); }

  private mark(id: string | null): void {
    const changed = id !== this.current;
    this.current = id;
    this.paintMark();
    if (changed) this.hooks.moved();
  }

  private paintMark(): void {
    const id = this.current;
    for (const r of this.body.querySelectorAll<HTMLElement>('.ep-ref, .ep-ev')) {
      const on = !!id && r.dataset.ev === id;
      r.classList.toggle('cur', on);
      // (said, not only shown: a marked link opens its card on the next press, another one marks itself first)
      if (on) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current');
    }
  }

  // ------------------------------------------------------------------------------------------------ rendering

  private num(id: string): number { return this.ep!.events.indexOf(id) + 1; }

  /** A paragraph's text with its `[[id|words]]` as numbered links. */
  private prose(b: EpisodeBeat, i: number): HTMLElement {
    const s = tr(b.text, lang);
    const p = h('p', { class: 'ep-p', 'data-i': String(i) });
    let last = 0;
    for (const m of s.matchAll(/\[\[([^|\]]+)\|([^\]]+)\]\]/g)) {
      p.append(s.slice(last, m.index));
      const id = m[1];
      // (a span, not a button: a button is an atomic box, so a link of several words would jump to a new line whole)
      const pick = () => {
        const e = EVENT.get(id);
        if (this.current === id && e) this.hooks.open(e); else this.mark(id);
      };
      p.append(h('span', {
        role: 'button', tabindex: 0, class: 'ep-ref', 'data-ev': id, title: t('epRefHint'), onclick: pick,
        onkeydown: (ev: Event) => { const k = (ev as KeyboardEvent).key; if (k === 'Enter' || k === ' ') { ev.preventDefault(); pick(); } },
      }, m[2], h('b', { class: 'ep-n', text: String(this.num(id)) })));
      last = m.index! + m[0].length;
    }
    p.append(s.slice(last));
    return p;
  }

  private paintMaps(): void {
    if (!this.ep) return;
    const y = this.mapYear;
    // the state shown: the latest one at or before the map's year
    let on = 0;
    this.ep.maps.forEach((m, i) => { if (y != null && m.year <= y) on = i; });
    for (const b of this.head.querySelectorAll<HTMLElement>('.ep-map')) {
      const k = Number(b.dataset.i);
      b.classList.toggle('on', k === on);
      b.setAttribute('aria-pressed', String(k === on));
    }
  }

  /** 加入演示, as on an event card: the episode in the teacher's classroom playlist (or out of it). */
  private showBtn(ep: Episode): HTMLElement | null {
    if (!this.hooks.present) return null;
    const on = !!this.hooks.inShow?.(ep);
    const b = iconBtn('present', t(on ? 'pAdded' : 'pAdd'), () => {
      const now = this.hooks.present!(ep);
      b.classList.toggle('on', now);
      b.title = t(now ? 'pAdded' : 'pAdd');
      b.setAttribute('aria-label', b.title);
    }, 'ep-show' + (on ? ' on' : ''));
    return b;
  }

  private render(): void {
    const ep = this.ep!, L = lang;
    const era = ERAS.find(x => x.id === ep.era);
    const mine = eraEpisodes(ep.era);
    const k = mine.indexOf(ep) + 1;
    fill(this.head,
      h('div', { class: 'ep-top' },
        h('small', { class: 'ep-k', style: era ? inkVars(era.color) : '', text: t('epKicker', { era: era ? tr(era.name, L) : '', k }) }),
        h('span', { class: 'ep-span' }, ...spanNodes(ep.span)),
        this.showBtn(ep),
        langBtn('hd-lang'),
        iconBtn('close', t('close'), () => this.stop(), 'ep-x')),
      h('h2', { class: 'ep-title', tabindex: -1, text: tr(ep.title, L) }),
      ep.maps.length > 1 ? h('div', { class: 'ep-maps', role: 'group', 'aria-label': t('epMap') }, ...ep.maps.map((m, i) => h('button', {
        type: 'button', class: 'ep-map', 'data-i': String(i), 'aria-pressed': 'false', text: tr(m.label, L),
        onclick: () => this.setYear(m.year, true),
      }))) : null);

    // every part and section opens with its heading
    const hd = (key: Key) => h('h3', { class: 'ep-h', text: t(key) });
    const sec = (cls: string, key: Key, ...kids: (HTMLElement | null)[]) => h('section', { class: cls }, hd(key), ...kids);
    let i = 0;
    const part = (key: 'epBackground' | 'epCourse' | 'epImpact', list: EpisodeBeat[]) => list.length ? sec('ep-part', key, ...list.map(b => this.prose(b, i++))) : null;

    const people = ep.people.length ? sec('ep-sec ep-ppl', 'epPeople',
      h('ul', {}, ...ep.people.map(p => h('li', {},
        p.person ? h('button', { type: 'button', class: 'ep-who', text: tr(p.name, L), onclick: () => this.hooks.person(p.person!) }) : h('b', { text: tr(p.name, L) }),
        h('span', { text: tr(p.role, L) }))))) : null;
    const terms = ep.terms.length ? sec('ep-sec ep-terms', 'epTerms',
      h('dl', {}, ...ep.terms.flatMap(x => [h('dt', { text: tr(x.term, L) }), h('dd', { text: tr(x.def, L) })]))) : null;
    const sources = ep.sources.length ? sec('ep-sec ep-srcs', 'epSources',
      ...ep.sources.map(s => h('figure', { class: 'ep-src' },
        h('blockquote', { lang: L === 'zh' ? 'zh-CN' : 'en', text: tr(s.quote, L) }),
        h('figcaption', { text: `— ${tr(s.cite, L)}` }),
        h('p', { text: tr(s.gloss, L) })))) : null;
    const events = sec('ep-sec', 'epEvents',
      h('ol', { class: 'ep-evs' }, ...ep.events.map(id => EVENT.get(id)).filter((e): e is HistEvent => !!e).map(e => h('li', {},
        h('button', { type: 'button', class: 'ep-ev', 'data-ev': e.id, onclick: () => this.hooks.open(e) },
          h('b', { class: 'ep-n', text: String(this.num(e.id)) }),
          h('time', { text: formatYear(e.year, L, { short: true }) }),
          h('span', { text: tr(e.title, L) })),
        hasStory(e) ? iconBtn('play', t('lsWatch'), () => this.hooks.play(e), 'ep-play') : null))));
    const checks = sec('ep-sec ep-checks', 'epCheck', ...ep.checks.map((c, qi) => this.check(c, qi)));
    const link = (id: string) => { const x = EPISODE.get(id); return x ? h('button', { type: 'button', class: 'ep-link', onclick: () => this.start(x) }, h('small', { text: SPAN(x.span) }), h('span', { text: tr(x.title, L) })) : null; };
    const rel = (ep.causes.length || ep.leads.length) ? h('section', { class: 'ep-sec ep-rel' },
      ep.causes.length ? h('div', {}, hd('epCauses'), ...ep.causes.map(link)) : null,
      ep.leads.length ? h('div', {}, hd('epLeads'), ...ep.leads.map(link)) : null) : null;
    const tags = h('p', { class: 'ep-tags' },
      ...ep.textbook.map(b => h('span', { class: 'ep-tag', text: `${t('epTextbook')} · ${bookShort(b.book)} ${t('lsUnit', { n: b.unit })}` })),
      ...ep.themes.map(id => THEME.get(id)).filter(Boolean).map(x => h('span', { class: 'ep-tag th', text: tr(x!.name, L) })));

    fill(this.body,
      h('p', { class: 'ep-q' }, h('span', { text: t('epQuestion') }), tr(ep.question, L)),
      part('epBackground', ep.background), part('epCourse', ep.course), part('epImpact', ep.impact),
      sources,
      h('details', { class: 'ep-ans' }, h('summary', { text: t('epAnswer') }), h('p', { text: tr(ep.answer, L) })),
      people, terms, events, checks, rel, tags);

    const at = EPISODES.indexOf(ep);
    const step = (to: Episode | undefined, cls: string, label: string) => h('button', { type: 'button', class: `btn ${cls}`, disabled: !to, onclick: () => to && this.start(to) },
      h('small', { text: label }), h('span', { text: to ? tr(to.title, L) : '' }));
    fill(this.nav, step(EPISODES[at - 1], 'ep-prev', `← ${t('epPrev')}`), step(EPISODES[at + 1], 'ep-next', `${t('epNext')} →`));
    this.paintMaps();
    this.paintMark();
  }

  private check(c: Episode['checks'][number], qi: number): HTMLElement {
    const L = lang;
    const picked = this.picked.get(qi);
    const done = picked != null;
    const box = h('div', { class: 'ep-chk' },
      h('p', { class: 'ep-chk-q', text: `${qi + 1}. ${tr(c.q, L)}` }),
      h('div', { class: 'ls-opts' }, ...c.options.map((o, k) => h('button', {
        type: 'button', class: 'ls-opt' + (done ? (k === c.answer ? ' ok' : k === picked ? ' bad' : ' dim') : ''), disabled: done,
        onclick: () => {
          this.picked.set(qi, k);
          const next = this.check(c, qi);
          box.replaceWith(next);
          // the verdict comes into view (on a phone it lands below the fold otherwise)
          const why = next.querySelector<HTMLElement>('.ep-why');
          why?.focus({ preventScroll: true });
          why?.scrollIntoView({ block: 'nearest' });
        },
      }, h('i', { text: 'ABCDE'[k] }), h('span', { text: tr(o, L) })))),
      done ? h('p', { class: 'ep-why ' + (picked === c.answer ? 'ok' : 'bad'), tabindex: -1, role: 'status' }, h('b', { text: picked === c.answer ? t('epRight') : t('epWrong') }), ' ', tr(c.why, L)) : null);
    return box;
  }
}
