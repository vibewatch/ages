import { WHY } from '../../shared/data/chapters.ts';
import { BOOKS, unitOf } from '../../shared/data/curriculum.ts';
import { formatArea, polityArea, realmArea } from '../../shared/data/areas.ts';
import { ERAS, RULERS } from '../../shared/data/eras.ts';
import { EVENT, EVENTS, hasStory } from '../../shared/data/events.ts';
import { tr } from '../../shared/data/i18n.ts';
import { JOURNEYS, PEOPLE, dynastyOfEra, eraIdOfDyn, journeysOf, personNamed, personWiki, type Journey, type Person } from '../../shared/data/corpus.ts';
import { episodesOf, personEpisodes } from '../../shared/data/episodes/index.ts';
import { unitLessons } from '../../shared/data/lessons/index.ts';
import { PLACE, isCapital, placeName } from '../../shared/data/places.ts';
import { SNAPSHOTS } from '../../shared/data/territories.ts';
import { trailsForEvent, trailsForPlace, type Trail } from '../../shared/data/trails.ts';
import type { Episode, Era, EventKind, HistEvent, I18n, Lesson, ModelRecipe, Place, Wiki, Year } from '../../shared/data/types.ts';
import { phaseAt } from '../../shared/lib/chronicle.ts';
import { LANE_ERA_RE } from '../../shared/lib/quiz.ts';
import { eraAt, formatYear, personYears } from '../../shared/lib/timeline.ts';
import { kindName, lang, t } from '../lib/i18n.ts';
import type { Progress } from '../lib/storage.ts';
import { shareLink } from '../lib/link.ts';
import { fillUnderWhite } from '../lib/contrast.ts';
import { fill, h, icon, iconBtn } from './dom.ts';
import { Preview } from './preview.ts';
import { capitalModel, personModel, placeModel } from '../../shared/data/heroes.ts';
import { LIFE, lifeOf, type LifeItem, type LifeKind } from '../../shared/data/life.ts';
import { lifeEvent, lifePlace } from '../../shared/data/scenery.ts';
import { eventSources } from '../../shared/data/sources.ts';
import { eventWorldLink, worldForRange } from '../../shared/data/world-sync.ts';
import { placeWiki } from '../../shared/data/wiki-titles.ts';

interface CardHooks {
  play(e: HistEvent): void;
  read(wiki: Wiki, title: string): void;
  open(e: HistEvent): void;
  era(id: string): void;
  place?(p: Place): void;
  lesson?(l: Lesson): void;
  trail?(trail: Trail, stopIndex: number): void;
  /** opens an episode that tells the event */
  episode?(ep: Episode): void;
  compare?(year: Year): void;
  compareYear?(): Year | null;
  eraQuiz?(eraId: string): void;
  close(): void;
  learned(e: HistEvent, on: boolean): void;
  journey(j: Journey): void;
  person(p: Person): void;
  life(l: LifeItem): void;
  year?(y: Year): void;
  /** adds the event to the classroom playlist or takes it out; returns whether it is in it now */
  present?(e: HistEvent): boolean;
  inShow?(e: HistEvent): boolean;
  /** the same for a journey */
  presentJourney?(j: Journey): boolean;
  journeyInShow?(j: Journey): boolean;
}

/** The phone layout (the bottom sheet), as in styles.css. */
const PHONE = matchMedia('(max-width: 720px)');

const LIFE_COLOR: Record<LifeKind, string> = { person: '#b8322a', building: '#8a6a3a', custom: '#3f7f6a', food: '#c0782a' };

/** The middle of a span (an open end counts as 2025): where a dated row moves the timeline. */
const mid = (a: Year, b: Year): Year => Math.round((a + Math.min(b, 2025)) / 2);

/** A generic model for events without their own recipe. */
const KIND_MODEL: Record<EventKind, ModelRecipe> = {
  prehistory: { kind: 'hut' }, politics: { kind: 'palace' }, war: { kind: 'army' }, reform: { kind: 'ding' }, culture: { kind: 'scroll' },
  science: { kind: 'compass' }, economy: { kind: 'junk' }, diplomacy: { kind: 'camel' }, revolution: { kind: 'flag' },
};

/** Enter / Space on a clickable list row (role=button) act as a click. */
const keyClick = (e: Event): void => {
  const k = (e as KeyboardEvent).key;
  if (k === 'Enter' || k === ' ') { e.preventDefault(); e.stopPropagation(); (e.currentTarget as HTMLElement).click(); }
};

/**
 * The info panel: a turntable 3D model of the subject on top, then a location line, the title, a stats grid, the main
 * actions and collapsible sections. Left-hand panel on desktop; on phones a bottom sheet with the model floated beside
 * the text, no hero buttons, and a handle that closes it. Shows an event, an era, a place
 * or a person. The Wikipedia reader unfolds to its right (on phones, in its place) and folds back.
 */
export class Card {
  readonly el: HTMLElement;
  private body: HTMLElement;
  private hero: HTMLElement;
  private heroTag: HTMLElement;
  private nav: HTMLElement;
  private grip: HTMLElement;
  private preview: Preview;
  event: HistEvent | null = null;
  era: Era | null = null;
  place: { p: Place; year: Year } | null = null;
  person: Person | null = null;
  life: LifeItem | null = null;
  /** The subject's article, as offered by the W button (set while rendering). */
  wiki: { w: Wiki; title: string } | null = null;
  /** The article the reader has open, so the W button shows it as unfolded. */
  reading: Wiki | null = null;
  /** After a subject is shown. */
  onShow: () => void = () => {};
  private live: HTMLElement;

  constructor(private hooks: CardHooks, private progress: Progress, still = false) {
    this.preview = new Preview(still);
    this.preview.canvas.title = t('dragTurn');
    this.heroTag = h('div', { class: 'hero-tag' });
    this.nav = h('div', { class: 'card-nav' });
    this.hero = h('div', { class: 'info-hero' }, this.preview.canvas, this.heroTag, this.nav);
    this.body = h('div', { class: 'card-body' });
    // phones: the sheet's handle sets its height — peek (title and summary), half, full. A tap toggles half and full;
    // a swipe up or down moves one step, and a swipe down from peek closes the card
    this.grip = h('button', { type: 'button', class: 'sheet-grip', 'aria-label': t('sheetSize') });
    let y0: number | null = null;
    this.grip.addEventListener('pointerdown', e => { y0 = e.clientY; this.grip.setPointerCapture(e.pointerId); });
    this.grip.addEventListener('pointerup', e => {
      if (y0 === null) return;
      const dy = e.clientY - y0;
      y0 = null;
      this.sheetStep(Math.abs(dy) < 24 ? 0 : dy > 0 ? -1 : 1);
    });
    this.grip.addEventListener('pointercancel', () => { y0 = null; });
    this.grip.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); this.sheetStep(e.key === 'ArrowUp' ? 1 : -1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.sheetStep(0); }
    });
    // screen readers hear the new subject's title, not the whole card again on every step
    this.live = h('p', { class: 'sr-only', 'aria-live': 'polite' });
    this.el = h('aside', { class: 'card', hidden: true }, this.grip, this.live, h('div', { class: 'card-main' }, this.hero, this.body));
    PHONE.addEventListener('change', () => this.placeHero());
  }

  /** The phone sheet's height: one step up (1) or down (-1), or a tap (0: half ⇄ full, peek → half). Down from peek closes. */
  private sheetStep(dir: -1 | 0 | 1): void {
    const panel = this.el.parentElement;
    if (!panel) return;
    const order = ['peek', 'half', 'full'] as const;
    const cur = order.indexOf((panel.dataset.sheet as typeof order[number]) ?? 'half');
    const i = cur < 0 ? 1 : cur;
    const next = dir === 0 ? (i === 2 ? 1 : i === 1 ? 2 : 1) : i + dir;
    if (next < 0) { panel.dataset.sheet = 'half'; this.hooks.close(); return; }
    panel.dataset.sheet = order[Math.min(2, next)];
  }

  /** On phones the model floats at the right of the text; elsewhere it heads the card. */
  private placeHero(): void {
    if (PHONE.matches) { if (this.body.firstChild !== this.hero) this.body.prepend(this.hero); }
    else if (this.hero.nextSibling !== this.body) this.body.before(this.hero);
  }

  /** Puts the reader beside the card. */
  attach(reader: HTMLElement): void { this.el.append(reader); }

  /** Marks the W button unfolded or not, and widens the card while reading. */
  setReading(w: Wiki | null): void {
    const at = document.activeElement as HTMLElement | null;
    const main = this.el.querySelector<HTMLElement>('.card-main');
    const reader = this.el.querySelector<HTMLElement>('.reader');
    this.reading = w;
    this.el.classList.toggle('reading', !!w);
    const b = this.el.querySelector<HTMLElement>('.card-main [data-act=wiki]');
    if (b && this.wiki) this.paintWiki(b, this.wiki.w);
    // in the column the article takes the card's place: keyboard focus goes with it (into the reader as it unfolds,
    // back to the W button as it folds), rather than falling to the page with the control that was hidden
    if (w && at && main?.contains(at) && !at.getClientRects().length) reader?.querySelector<HTMLElement>('.rd-fold')?.focus({ preventScroll: true });
    else if (!w && b && (!at || at === document.body || reader?.contains(at)) && b.getClientRects().length) b.focus({ preventScroll: true });
  }

  get open(): boolean { return !this.el.hidden; }

  /** Pauses the turntable while a story owns the screen. */
  setActive(on: boolean): void { this.preview.active = on && this.open; }

  private set(o: { event?: HistEvent; era?: Era; place?: { p: Place; year: Year }; person?: Person; life?: LifeItem }): void {
    const sameSubject = !this.el.hidden && !!(
      (o.event && o.event === this.event) ||
      (o.era && o.era === this.era) ||
      (o.place && o.place.p === this.place?.p) ||
      (o.person && o.person === this.person) ||
      (o.life && o.life === this.life)
    );
    const prevScroll = this.body.scrollTop;
    this.event = o.event ?? null;
    this.era = o.era ?? null;
    this.place = o.place ?? null;
    this.person = o.person ?? null;
    this.life = o.life ?? null;
    this.el.hidden = false;
    // a re-render replaces what had keyboard focus (prev / next, a related row): keep it in the card
    const at = document.activeElement as HTMLElement | null;
    const had = at && at !== this.el && this.el.contains(at) ? at.dataset.ib ?? '' : null;
    this.render();
    if (had !== null && !this.el.contains(document.activeElement)) {
      const same = had ? this.nav.querySelector<HTMLElement>(`[data-ib="${had}"]`) : null;
      const head = this.body.querySelector<HTMLElement>('h2');
      if (head) head.tabIndex = -1;
      (same ?? head)?.focus({ preventScroll: true });
    }
    if (!sameSubject) {
      // emptied, then filled a moment later, so screen readers notice the change even when the card just appeared
      const title = this.body.querySelector('h2')?.textContent ?? '';
      this.live.textContent = '';
      setTimeout(() => { this.live.textContent = title; }, 60);
    }
    this.body.scrollTop = sameSubject ? prevScroll : 0;
    this.setActive(true);
    this.onShow();
  }
  showEvent(e: HistEvent): void { this.set({ event: e }); }
  showEra(era: Era): void { this.set({ era }); }
  /** A settlement, pass or site: its names through the ages, capital years, lore, records and nearby events. */
  showPlace(p: Place, year: Year): void { this.set({ place: { p, year } }); }
  showPerson(p: Person): void { this.set({ person: p }); }
  /** A building, custom, food or figure of a dynasty's everyday life (life.ts). */
  showLife(l: LifeItem): void { this.set({ life: l }); }

  hide(): void {
    this.el.hidden = true;
    // the next card opens at half height again (a full sheet would hide the map it was opened from)
    if (this.el.parentElement) this.el.parentElement.dataset.sheet = 'half';
    this.preview.active = false;
    this.event = this.era = this.place = this.person = this.life = null;
  }

  render(): void {
    // the model's hint follows the language (tip.ts made it the canvas's accessible name)
    this.preview.canvas.title = t('dragTurn');
    this.preview.canvas.setAttribute('aria-label', t('dragTurn'));
    this.wiki = null;
    if (this.event) this.renderEvent(this.event);
    else if (this.era) this.renderEra(this.era);
    else if (this.place) this.renderPlace(this.place.p, this.place.year);
    else if (this.person) this.renderPerson(this.person);
    else if (this.life) this.renderLife(this.life);
    this.grip.setAttribute('aria-label', t('close'));
    this.grip.title = t('close');
    this.placeHero();
  }

  // ------------------------------------------------------------ building blocks

  /** The hero strip: model, type tag with catalogue index, and prev / next / close. */
  private setHero(model: ModelRecipe | null, tag: string, color: string, idx: [number, number] | string | null, prev?: () => void, next?: () => void): void {
    void this.preview.show(model);
    fill(this.heroTag,
      h('span', { class: 'type-chip', style: `--k:${color.startsWith('#') ? fillUnderWhite(color) : color}`, text: tag }),
      typeof idx === 'string' ? h('span', { class: 'cat-idx track', 'data-testid': 'card-track', text: idx })
        : idx ? h('span', { class: 'cat-idx' }, String(idx[0]), h('small', { text: ` / ${idx[1]}` })) : null);
    fill(this.nav,
      prev ? iconBtn('prev', t('prev'), prev) : null,
      next ? iconBtn('next', t('next'), next) : null,
      this.event && this.hooks.present ? this.showBtn(this.event) : null,
      iconBtn('link', t('share'), e => void this.share(e.currentTarget as HTMLElement), 'card-share'),
      iconBtn('close', t('close'), () => this.hooks.close(), 'card-x'));
  }
  /** 加入演示: puts the event in the teacher's classroom playlist (or takes it out). */
  private showBtn(e: HistEvent): HTMLElement {
    const on = !!this.hooks.inShow?.(e);
    const b = iconBtn('present', t(on ? 'pAdded' : 'pAdd'), () => {
      const now = this.hooks.present!(e);
      b.classList.toggle('on', now);
      b.title = t(now ? 'pAdded' : 'pAdd');
      b.setAttribute('aria-label', b.title);
    }, 'card-show' + (on ? ' on' : ''));
    return b;
  }

  private async share(b: HTMLElement): Promise<void> {
    const subject = this.body.querySelector('h2')?.textContent;
    const r = await shareLink(subject ? `${subject} · ${document.title}` : document.title);
    if (r !== 'copied') return;
    b.classList.add('on');
    b.title = t('copied');
    b.setAttribute('aria-label', t('copied'));
    setTimeout(() => { b.classList.remove('on'); b.title = t('share'); b.setAttribute('aria-label', t('share')); }, 2000);
  }
  private eyebrow(...parts: (string | Node | null | undefined)[]): HTMLElement {
    const kids = parts.filter(Boolean) as (string | Node)[];
    return h('div', { class: 'eyebrow' }, icon('pin'), ...kids.flatMap((k, i) => (i ? [h('i', { 'aria-hidden': 'true', text: '·' }), k] : [k])));
  }
  private stats(...cells: ([string, string | Node] | null)[]): HTMLElement {
    return h('dl', { class: 'stats' }, ...(cells.filter(Boolean) as [string, string | Node][]).map(([k, v]) => h('div', {}, h('dt', { text: k }), h('dd', {}, v))));
  }
  private sec(title: string, open: boolean, ...kids: (Node | null)[]): HTMLElement {
    const d = h('details', { class: 'sec' }, h('summary', {}, h('span', { text: title })), ...(kids.filter(Boolean) as Node[]));
    d.open = open;
    return d;
  }
  private wikiBtn(w: Wiki, title: string): HTMLElement {
    this.wiki ??= { w, title };
    const b = h('button', { type: 'button', class: 'btn', 'data-act': 'wiki', onclick: () => this.hooks.read(w, title) }, h('b', { class: 'w', text: 'W' }), h('span'));
    this.paintWiki(b, w);
    return b;
  }
  private paintWiki(b: HTMLElement, w: Wiki): void {
    const on = !!this.reading && this.reading.zh === w.zh && this.reading.en === w.en;
    b.classList.toggle('on', on);
    b.setAttribute('aria-expanded', String(on));
    b.querySelector('span')!.textContent = on ? t('fold') : t('read');
  }
  private evList(evs: HistEvent[]): HTMLElement {
    return h('ul', { class: 'evlist' }, ...evs.map(e => h('li', {},
      h('button', { type: 'button', onclick: () => this.hooks.open(e) },
        h('span', { class: 'y', text: formatYear(e.year, lang, { short: true }) }),
        h('span', { text: tr(e.title, lang) }),
        this.progress.learned.has(e.id) ? h('i', { class: 'ok', role: 'img', 'aria-label': t('learned'), text: '✓' }) : null))));
  }
  private span(a: Year, b: Year): string {
    return a === b ? formatYear(a, lang, { short: true }) : `${formatYear(a, lang, { short: true })} – ${b >= 2100 ? '' : formatYear(b, lang, { short: true })}`;
  }
  private personChip(n: I18n): HTMLElement {
    const p = personNamed(n.zh);
    return p
      ? h('button', { type: 'button', class: 'chip link', title: tr(p.title, lang), onclick: () => this.hooks.person(p) }, tr(n, lang))
      : h('span', { class: 'chip', text: tr(n, lang) });
  }
  private eraLink(era: Era): HTMLElement {
    return h('button', { type: 'button', class: 'era-link', style: `--c:${era.color}`, onclick: () => this.hooks.era(era.id) }, h('i'), tr(era.name, lang));
  }
  /** A list of dated rows (names, notes, rulers, journey stops); a row moves the timeline to its year. */
  private yearRows(rows: { y: string; to: Year; label: Node; cls?: string }[]): HTMLElement {
    return h('ul', { class: 'periods' }, ...rows.map(r => h('li', {
      class: r.cls, style: 'cursor:pointer', role: 'button', tabindex: 0, onkeydown: keyClick,
      onclick: () => this.hooks.year?.(r.to),
    }, h('span', { class: 'y', text: r.y }), r.label)));
  }
  /** 线索: the trails through the subject, each opening at the subject's stop. */
  private trailsSec(list: { trail: Trail; stopIndex: number }[]): HTMLElement | null {
    return list.length ? this.sec(t('trails'), true,
      h('div', { class: 'people card-trails', 'data-testid': 'card-trails' },
        ...list.map(({ trail, stopIndex }) =>
          h('button', {
            type: 'button',
            class: 'chip link trail-chip',
            'data-act': 'open-trail',
            'data-trail': trail.id,
            style: `--tc:${trail.color}`,
            onclick: () => this.hooks.trail?.(trail, stopIndex),
          }, `${tr(trail.title, lang)} (${stopIndex + 1}/${trail.stops.length})`)))) : null;
  }
  private lifeChips(items: LifeItem[]): HTMLElement {
    return h('div', { class: 'people' }, ...items.map(x =>
      h('button', { type: 'button', class: `chip link life-chip k-${x.kind}`, onclick: () => this.hooks.life(x) }, tr(x.name, lang))));
  }
  /** Title block; in the minimised state it is all that shows under the hero. */
  private title(eyebrow: HTMLElement | null, title: string, sub?: string | null, badges: (Node | null)[] = []): HTMLElement {
    return h('div', { class: 'ttl' }, eyebrow, h('h2', { text: title }), sub ? h('p', { class: 'sub', text: sub }) : null,
      badges.some(Boolean) ? h('div', { class: 'badges' }, ...(badges.filter(Boolean) as Node[])) : null);
  }

  // ------------------------------------------------------------ views

  private renderPlace(p: Place, year: Year): void {
    const L = lang;
    const era = eraAt(year);
    const life = era ? lifeOf(era.id).find(l => lifePlace(l)?.id === p.id) : undefined;
    const now = placeName(p, year);
    const names: { from: Year; to: Year; name: I18n }[] = [];
    for (const n of [...(p.names ?? []), ...(p.periods ?? [])].sort((a, b) => a.from - b.from)) {
      const same = names.find(m => m.name.zh === n.name.zh && n.from <= m.to + 1);
      if (same) same.to = Math.max(same.to, n.to); else names.push({ ...n });
    }
    const notes = [...(p.notes ?? [])].sort((a, b) => a.from - b.from);
    const d2 = (e: { lon: number; lat: number }) => (e.lon - p.lon) ** 2 + (e.lat - p.lat) ** 2;
    const evs = EVENTS.filter(e => e.scope === p.scope && (e.place === p.id || d2(e) < 0.6 ** 2)).sort((a, b) => a.year - b.year).slice(0, 14);
    const twin = life ? lifeEvent(life) : undefined;
    if (twin && !evs.includes(twin)) evs.unshift(twin);
    const modern = p.modern && p.modern.zh !== now.zh ? p.modern : now.zh !== p.name.zh ? p.name : undefined;
    const capYears = (p.capital ?? []).reduce((s, [a, b]) => s + Math.max(1, Math.min(b, 1949) - a), 0);
    this.setHero(placeModel(p, year), t(p.kind === 'pass' ? 'pass' : 'place'), '#c9a45c', null);
    const showNames = names.length > 1 || (names.length === 1 && names[0].name.zh !== now.zh);
    fill(this.body,
      this.title(modern ? this.eyebrow(`${t('today')} ${tr(modern, L)}`) : null, tr(now, L), null,
        [isCapital(p, year) ? h('span', { class: 'badge star', text: '★ ' + t('capitalNow') }) : null]),
      this.stats([t('when'), formatYear(year, L)], capYears ? [t('asCapital'), t('years', { n: capYears })] : [t('eventsN'), String(evs.length)]),
      p.lore ? h('p', { class: 'sum' }, h('b', { text: tr(p.lore.tag, L) + ' · ' }), tr(p.lore.desc, L)) : null,
      life ? h('p', { class: 'sum', text: tr(life.desc, L) }) : null,
      h('div', { class: 'acts' },
        this.wikiBtn(life?.wiki ?? placeWiki(p.name.zh) ?? { zh: p.name.zh, en: p.name.en }, tr(p.name, L))),
      showNames ? this.sec(t('namesThrough'), true, this.yearRows(names.map(n => ({
        y: this.span(n.from, n.to), to: mid(n.from, n.to), label: h('b', { text: tr(n.name, L) }), cls: year >= n.from && year <= n.to ? 'cur' : '',
      })))) : null,
      p.capital?.length ? this.sec(t('asCapital'), true,
        h('div', { class: 'people caps-list', 'data-testid': 'place-capitals' },
          ...p.capital.map(([a, b]) => {
            const y = mid(a, b);
            const capEra = eraAt(y);
            const label = capEra ? `${tr(capEra.name, L)} · ${this.span(a, b)}` : this.span(a, b);
            return h('button', {
              type: 'button',
              class: 'chip link' + (year >= a && year <= b ? ' on' : ''),
              // (the span the map's year is in: a jump, not a toggle, so aria-current rather than aria-pressed)
              'aria-current': year >= a && year <= b ? 'true' : undefined,
              'data-act': 'jump-capital',
              'data-year': String(y),
              onclick: () => this.hooks.year?.(y),
            }, label);
          }))) : null,
      this.trailsSec(trailsForPlace(p.id, id => EVENT.get(id)?.place)),
      notes.length ? this.sec(t('notes'), true, this.yearRows(notes.map(n => ({
        y: this.span(n.from, n.to), to: mid(n.from, n.to), label: h('span', { text: tr(n.text, L) }),
      })))) : null,
      evs.length ? this.sec(t('nearby'), true, this.evList(evs)) : null,
    );
  }

  private personEvents(p: Person): HistEvent[] {
    const keys = [p.name.zh, ...p.aliases, ...p.tokens].filter(k => k.length > 1);
    const [y0, y1] = [p.span[0] - 15, p.span[1] + 30];
    return EVENTS.filter(e =>
      e.people?.some(n => n.zh === p.name.zh || personNamed(n.zh) === p) ||
      p.tokens.some(tk => tk.length > 1 && (e.title.zh.includes(tk) || e.headline?.zh.includes(tk))) ||
      (e.year >= y0 && e.year <= y1 && keys.some(k => e.summary.zh.includes(k)))
    ).sort((a, b) => a.year - b.year).slice(0, 16);
  }
  private journeyBtn(p: Person): HTMLElement[] {
    return journeysOf(p.id).flatMap(j => this.playJourneyBtn(j));
  }
  /** A journey's play button, and beside it (for a teacher) the one that puts it in the classroom playlist. */
  private playJourneyBtn(j: Journey): HTMLElement[] {
    const play = h('button', { type: 'button', class: 'btn primary', 'data-act': 'journey', onclick: () => this.hooks.journey(j) }, icon('play'), h('span', { text: tr(j.title, lang) }));
    if (!this.hooks.presentJourney) return [play];
    const label = (on: boolean) => `${t(on ? 'pAdded' : 'pAddJourney')} · ${tr(j.title, lang)}`;
    const on = !!this.hooks.journeyInShow?.(j);
    const b = iconBtn('present', label(on), () => {
      const now = this.hooks.presentJourney!(j);
      b.classList.toggle('on', now);
      b.title = label(now);
      b.setAttribute('aria-label', b.title);
    }, 'card-show-j' + (on ? ' on' : ''));
    return [play, b];
  }
  private lifespan(p: Person): [string, string] {
    return [t(p.legend ? 'when' : p.fl ? 'active' : 'lifespan'), personYears(p, lang)];
  }

  /** The episodes that tell a subject, as links (篇章). */
  private episodeChips(eps: Episode[]): HTMLElement | null {
    if (!this.hooks.episode || !eps.length) return null;
    return h('p', { class: 'card-eps', 'data-testid': 'card-eps' }, h('b', { text: t('cardEpisodes') }),
      ...eps.map(ep => h('button', { type: 'button', class: 'chip link', 'data-ep': ep.id, onclick: () => this.hooks.episode?.(ep) }, tr(ep.title, lang))));
  }

  private renderPerson(p: Person): void {
    const L = lang;
    const evs = this.personEvents(p);
    const era = ERAS.find(e => e.scope === 'china' && e.id === eraIdOfDyn(p.dyn));
    const bio = p.bio ?? LIFE.find(x => x.person?.id === p.id && x.desc.zh !== p.title.zh)?.desc;
    const jStops = journeysOf(p.id)[0]?.stops ?? [];
    const i = PEOPLE.indexOf(p);
    this.setHero(personModel(p), t('person'), '#b8322a', i >= 0 ? [i + 1, PEOPLE.length] : null);
    fill(this.body,
      this.title(null, tr(p.name, L), tr(p.title, L)),
      this.stats(this.lifespan(p), era ? [t('dynasty'), this.eraLink(era)] : null),
      bio?.zh ? h('p', { class: 'sum', text: tr(bio, L) }) : null,
      this.episodeChips(personEpisodes(p.id)),
      p.aliases.length && L === 'zh' ? h('p', { class: 'sum', text: '又称 ' + p.aliases.join('、') }) : null,
      h('div', { class: 'acts' },
        ...this.journeyBtn(p),
        this.wikiBtn(personWiki(p), tr(p.name, L))),
      jStops.length ? this.sec(t('journey'), true, this.yearRows(jStops.map(s => ({
        y: p.legend ? tr(s.era, L) : formatYear(s.year, L, { short: true }), to: s.year,
        label: h('span', { text: `${tr(s.name, L)}${s.title.zh && s.title.zh !== s.name.zh ? ' · ' + tr(s.title, L) : ''}` }),
      })))) : null,
      evs.length ? this.sec(t('events'), true, this.evList(evs)) : null,
    );
  }

  private renderLife(l: LifeItem): void {
    const L = lang;
    const era = ERAS.find(e => e.id === l.era);
    const all = lifeOf(l.era);
    const i = all.indexOf(l);
    const go = (k: number) => this.hooks.life(all[(i + k + all.length) % all.length]);
    const cardModel = l.model.bare ? { ...l.model, bare: undefined } : l.model;
    this.setHero(cardModel, t(l.kind), LIFE_COLOR[l.kind], [i + 1, all.length], () => go(-1), () => go(1));
    const others = all.filter(x => x !== l);
    const twin = lifeEvent(l);
    // a figure in the people index: this one card also carries their lifespan, journey and events
    const p = l.person;
    const evs = p ? this.personEvents(p) : twin ? [twin] : [];
    const desc = (p?.bio && tr(l.desc, L) === tr(p.title, L)) ? p.bio : l.desc;
    fill(this.body,
      this.title(null, tr(l.name, L), p ? tr(p.title, L) : null),
      this.stats(p ? this.lifespan(p) : null, era ? [t('dynasty'), this.eraLink(era)] : null),
      tr(desc, L) ? h('p', { class: 'sum', text: tr(desc, L) }) : null,
      p ? this.episodeChips(personEpisodes(p.id)) : null,
      h('div', { class: 'acts' }, ...(p ? this.journeyBtn(p) : []), this.wikiBtn(l.wiki, tr(l.name, L))),
      evs.length ? this.sec(t(p ? 'events' : 'relEvent'), true, this.evList(evs)) : null,
      others.length ? this.sec(t('sameEra'), true, this.lifeChips(others)) : null,
    );
  }

  /**
   * The events being learned (a chapter's events to know, a lesson's events): an event card opened from among them steps
   * through them with ← → and says where it is ("Chapter 5 · event 2 of 6") instead of walking the whole catalogue.
   */
  track: { ids: string[]; label: (i: number, m: number) => string } | null = null;
  setTrack(tr: Card['track']): void {
    const same = (tr?.ids.join() ?? '') === (this.track?.ids.join() ?? '');
    this.track = tr;
    if (!same && this.event) this.render();
  }

  /** The events ← → walk from `e`: the learning track when `e` is on it, else every China event in time order. */
  private walk(e: HistEvent): HistEvent[] {
    if (this.track?.ids.includes(e.id)) return this.track.ids.map(id => EVENT.get(id)).filter((x): x is HistEvent => !!x);
    return EVENTS.filter(x => x.scope === 'china');
  }
  /** The event before / after the open one. */
  neighbor(dir: number): HistEvent | undefined {
    if (!this.event) return undefined;
    const list = this.walk(this.event);
    const i = list.indexOf(this.event);
    return i >= 0 ? list[i + dir] : undefined;
  }

  private renderEvent(e: HistEvent): void {
    const L = lang;
    const list = this.walk(e);
    const onTrack = !!this.track?.ids.includes(e.id);
    const i = list.indexOf(e);
    const place = e.place ? PLACE.get(e.place) : undefined;
    // in a boundary year (221 BCE: Warring States ends, Qin begins) the new era wins, as on the headline (eraAt)
    const spans = (x: Era) => x.scope === e.scope && e.year >= x.start && e.year <= x.end;
    const era = ERAS.findLast(x => spans(x) && !x.lane) ?? ERAS.findLast(spans);
    const when = formatYear(e.year, L) + (e.end && e.end !== e.year ? ' – ' + formatYear(e.end, L) : '');
    const learned = this.progress.learned.has(e.id);
    const learnBtn = h('button', { type: 'button', class: 'btn ghost' + (learned ? ' on' : ''), 'aria-pressed': String(learned), title: t('markLearned') }, icon('check'), h('span', { text: t('learned') }));
    learnBtn.addEventListener('click', () => {
      const on = this.progress.toggleLearned(e.id);
      learnBtn.classList.toggle('on', on);
      learnBtn.setAttribute('aria-pressed', String(on));
      this.hooks.learned(e, on);
    });
    const playBtn = hasStory(e) ? h('button', { type: 'button', class: 'btn primary', 'data-act': 'play', onclick: () => this.hooks.play(e) }, icon('play'), h('span', { text: t('playStory') })) : null;
    const units = e.curriculum.map(c => {
      const u = unitOf(c.book, c.unit);
      const ls = unitLessons(c.book, c.unit)[0];
      const label = [h('b', { text: tr(BOOKS[c.book].name, L) }), ' ', h('span', { text: u ? tr(u.title, L) : `#${c.unit}` })];
      return h('li', {}, ls && this.hooks.lesson
        ? h('button', { type: 'button', class: 'unit-link', 'data-act': 'open-lesson', 'data-lesson': ls.id, onclick: () => this.hooks.lesson?.(ls) }, ...label, h('i', { class: 'unit-go', 'aria-hidden': 'true', text: ' →' }))
        : h('span', {}, ...label));
    });
    const src = eventSources(e);
    const wsync = eventWorldLink(e.id, e.year, e.end);
    const twin = LIFE.find(l => lifeEvent(l) === e);
    const rawModel = (!e.model?.hero && twin?.model) ? twin.model : (e.model ?? KIND_MODEL[e.kind]);
    const evModel: ModelRecipe = rawModel.year !== undefined ? rawModel : { ...rawModel, year: e.year };
    this.setHero(evModel, kindName(e.kind), `var(--k-${e.kind})`, onTrack ? this.track!.label(i + 1, list.length) : i >= 0 ? [i + 1, list.length] : null,
      i > 0 ? () => this.hooks.open(list[i - 1]) : undefined, i >= 0 && i < list.length - 1 ? () => this.hooks.open(list[i + 1]) : undefined);
    const placeEl = place
      ? (this.hooks.place
          ? h('button', { type: 'button', class: 'ey-p link', 'data-act': 'open-place', onclick: () => this.hooks.place?.(place) }, icon('pin'), tr(placeName(place, e.year), L))
          : h('span', { class: 'ey-p' }, icon('pin'), tr(placeName(place, e.year), L)))
      : null;
    fill(this.body,
      this.title(h('div', { class: 'eyebrow' }, h('b', { class: 'ey-y', text: when }),
        placeEl ? h('i', { 'aria-hidden': 'true', text: '·' }) : null, placeEl,
        era ? h('i', { 'aria-hidden': 'true', text: '·' }) : null, era ? this.eraLink(era) : null), tr(e.title, L), null, [
        this.progress.watched.has(e.id) ? h('span', { class: 'badge seen', text: '✓ ' + t('watched') }) : null,
      ]),
      h('p', { class: 'sum', text: tr(e.summary, L) }),
      this.episodeChips(episodesOf(e.id)),
      WHY[e.id] ? h('p', { class: 'why', 'data-testid': 'card-why' }, h('b', { text: t('whyTitle') }), h('span', { text: tr(WHY[e.id], L) })) : null,
      h('div', { class: 'acts' }, playBtn, e.wiki ? this.wikiBtn(e.wiki, tr(e.title, L)) : null, learnBtn),
      e.points.length ? this.sec(t('keyPoints'), true, h('ul', { class: 'points' }, ...e.points.map(p => h('li', { text: tr(p, L) })))) : null,
      e.people?.length ? this.sec(t('people'), true, h('div', { class: 'people' }, ...e.people.map(p => this.personChip(p)))) : null,
      units.length ? this.sec(t('textbook'), false, h('ul', { class: 'units' }, ...units)) : null,
      this.trailsSec(trailsForEvent(e.id)),
      this.sec(t('worldSync'), false,
        h('div', { class: 'card-world', 'data-testid': 'card-world' },
          h('b', { class: 'cw-title', text: tr(wsync.title, L) }),
          h('p', { class: 'cw-note', text: tr(wsync.note, L) }))),
      this.sec(t('sources'), false,
        h('div', { class: 'card-sources', 'data-testid': 'card-sources', 'data-source-kind': src.kind },
          h('p', { class: 'src-prov', text: tr(src.provenance, L) }),
          h('ul', { class: 'units src-list' }, ...src.classics.map(c => h('li', { text: tr(c, L) }))),
          src.uncertainty ? h('p', { class: 'src-note', text: tr(src.uncertainty, L) }) : null)),
    );
  }

  private renderEra(era: Era): void {
    const L = lang;
    const cap = era.capital ? PLACE.get(era.capital) : undefined;
    const i = ERAS.indexOf(era);
    const dy = dynastyOfEra(era.name.zh);
    const overview = era.overview ?? dy?.summary;
    const rulers = RULERS.filter(r => r.era === era.id);
    const evs = EVENTS.filter(e =>
      e.scope === era.scope &&
      e.source !== 'chronicle' &&
      e.year >= era.start &&
      e.year <= era.end &&
      (!era.lane || (LANE_ERA_RE[era.id]?.test(e.title.zh + e.summary.zh) ?? true))
    ).sort((a, b) => a.year - b.year);
    const figures = PEOPLE.filter(p => eraIdOfDyn(p.dyn) === era.id).sort((a, b) => a.span[0] - b.span[0]);
    const journeys = JOURNEYS.filter(j => eraIdOfDyn(j.dyn) === era.id);
    const life = lifeOf(era.id).filter(x => x.kind !== 'person');
    const worldList = worldForRange(era.start, era.end, 3);
    const phases = SNAPSHOTS.filter(s => era.lane ? polityArea(s.id, era.id) > 0 : (s.year >= era.start && s.year <= era.end));
    const cmpY = this.hooks.compareYear?.() ?? null;
    const cmpSnapId = cmpY != null ? phaseAt(cmpY)?.snap.id : null;
    const canQuiz = evs.some(e => e.year > -10_000) && !!this.hooks.eraQuiz;
    const quizBtn = canQuiz
      ? h('button', { type: 'button', class: 'btn', 'data-act': 'era-quiz', onclick: () => this.hooks.eraQuiz?.(era.id) }, icon('quiz'), h('span', { text: t('eraQuiz') }))
      : null;
    const seat = cap ? tr(placeName(cap, era.start), L) : dy?.seat.zh ? tr(dy.seat, L) : '';
    const seatEl = seat
      ? (cap && this.hooks.place
          ? h('div', { class: 'eyebrow' }, h('button', { type: 'button', class: 'ey-p link', 'data-act': 'open-place', onclick: () => this.hooks.place?.(cap) }, '★ ' + seat))
          : this.eyebrow('★ ' + seat))
      : null;
    this.setHero(capitalModel(era), t('era'), era.color, [i + 1, ERAS.length],
      i > 0 ? () => this.hooks.era(ERAS[i - 1].id) : undefined, i < ERAS.length - 1 ? () => this.hooks.era(ERAS[i + 1].id) : undefined);
    fill(this.body,
      this.title(seatEl, tr(era.name, L)),
      this.stats([t('when'), `${formatYear(era.start, L, { short: true })} – ${formatYear(era.end, L, { short: true })}`], era.start > -5000 ? [t('duration'), t('years', { n: Math.max(1, era.end - era.start) })] : null),
      h('p', { class: 'sum', text: tr(era.summary, L) }),
      (era.wiki || quizBtn) ? h('div', { class: 'acts' }, era.wiki ? this.wikiBtn(era.wiki, tr(era.name, L)) : null, quizBtn) : null,
      overview?.zh ? this.sec(t('overview'), true, h('p', { class: 'sum', text: tr(overview, L) })) : null,
      phases.length ? this.sec(t('eraPhases'), true,
        h('ul', { class: 'periods era-phases', 'data-testid': 'era-phases' },
          ...phases.map(s => {
            const area = era.lane ? polityArea(s.id, era.id) : realmArea(s.id);
            const cleanTitle = tr(s.title, L).replace(/^[^·（(]*\d[^·（(]*·\s*(?=\S)/, '');
            const isCmp = cmpSnapId === s.id;
            return h('li', { class: 'era-phase-row' },
              h('button', {
                type: 'button',
                class: 'era-phase-jump',
                'data-act': 'era-phase',
                'data-year': String(s.year),
                onclick: () => this.hooks.year?.(s.year),
              },
                h('span', { class: 'y', text: formatYear(s.year, L, { short: true }) }),
                h('b', { class: 'ep-title', text: cleanTitle }),
                area > 0 ? h('span', { class: 'ep-area', text: formatArea(area, L, true) }) : null),
              this.hooks.compare ? h('button', {
                type: 'button',
                class: 'era-phase-cmp' + (isCmp ? ' on' : ''),
                'data-act': 'era-compare',
                'data-year': String(s.year),
                'aria-pressed': String(isCmp),
                title: t('cmpTitle'),
                onclick: () => this.hooks.compare?.(s.year),
              }, isCmp ? `✓ ${t('cmpActive')}` : `⇄ ${t('cmpBtn')}`) : null);
          }))) : null,
      worldList.length ? this.sec(t('worldSync'), true,
        h('ul', { class: 'periods world-list', 'data-testid': 'card-world' },
          ...worldList.map(w => h('li', {},
            h('span', { class: 'y', text: tr(w.region, L) }),
            h('div', { class: 'wl-body' },
              h('b', { text: tr(w.title, L) }),
              h('p', { class: 'wl-sum', text: tr(w.summary, L) })))))) : null,
      rulers.length ? this.sec(t('rulers'), true, this.yearRows(rulers.map(r => ({
        y: this.span(r.start, r.end), to: Math.round((r.start + r.end) / 2), label: h('b', { text: tr(r.name, L) }),
      })))) : null,
      journeys.length ? this.sec(t('journeys'), true, h('div', { class: 'acts' }, ...journeys.flatMap(j => this.playJourneyBtn(j)))) : null,
      figures.length ? this.sec(t('figures'), true, h('div', { class: 'people' }, ...figures.map(p => this.personChip(p.name)))) : null,
      life.length ? this.sec(t('lifeOf'), true, this.lifeChips(life)) : null,
      evs.length ? this.sec(t('pEvents'), true, this.evList(evs)) : null,
    );
  }
}
