import { CHAPTERS, chapterAt, type Chapter } from '../../shared/data/chapters.ts';
import { reignAt, regionalReignsAt } from '../../shared/data/corpus.ts';
import { ERAS } from '../../shared/data/eras.ts';
import { eraEpisodes } from '../../shared/data/episodes/index.ts';
import { EVENTS } from '../../shared/data/events.ts';
import { tr } from '../../shared/data/i18n.ts';
import type { Episode, Era, HistEvent, Year } from '../../shared/data/types.ts';
import { clampYear, eraAt, formatYear, rulerAt, YEAR_MAX } from '../../shared/lib/timeline.ts';
import { inkVars, onFillVars, readableOn, PANEL_DARK, PANEL_LIGHT } from '../lib/contrast.ts';
import { kindName, lang, t } from '../lib/i18n.ts';
import { load, save } from '../lib/storage.ts';
import { h, iconBtn, setIcon } from './dom.ts';

/** one row of the stream: an era's opening (a chapter of history) or an entry */
interface Row { year: Year; el: HTMLElement; e?: HistEvent; era?: Era; top: number }

/** the reader's pause on a row (ms) before the year is final and the entry "settled" */
const SETTLE_MS = 420;
/** the year is announced once it has rested this long, and during play at most this often */
const SAY_REST_MS = 900, SAY_PLAY_MS = 5000;
/** play's scroll speed at 1× (px per second), and the longest frame it steps (s: a stalled tab does not leap) */
const PLAY_PX_S = 42, PLAY_MAX_DT = 0.1;
/** a row brought to the "now" line sits this many px above it (so the line crosses it) */
const LINE_NUDGE = 4;
/** the "now" line's height (% of the stream) when `--line-n` is unset */
/** the chapter discs' size (px; .an-chaps .tl-ch in styles.css) */
const CHAP_DISC = 18;
/** the dynasty bands' opacity over the ruler (.an-seg in styles.css): their names are set in a colour that reads on it */
const SEG_ALPHA = 0.8;
const LINE_N_DEFAULT = 30;
const SPEEDS = [0.5, 1, 2];
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/**
 * The annals (docs/design/annals.md): time as a chronicle to read. `head` is the "now" readout at the top of the
 * column — the era (click for its card), the year, the reign, play; `el` is the column's body — a slim dynasty ruler (the
 * whole span at a glance, drawn to the stream's proportions; press or drag for long jumps, the learning path's chapters
 * numbered beside it) and the stream: every era with its entries, curated events set large, chronicle entries one line.
 *
 * A fixed "now" line sits at `--line-n`% of the stream's height; the row crossing it is the moment on the map and the
 * year runs on smoothly between rows, so reading down moves through time. Space follows the amount of history, not the
 * calendar. It keeps the old timeline's interface (set / step / play / select / chapters), so the app drives it the same.
 */
export class Annals {
  readonly el: HTMLElement;
  readonly head: HTMLElement;
  private stream: HTMLElement;
  private ruler: HTMLElement;
  private segs: HTMLElement;
  private chaps: HTMLElement;
  private thumb: HTMLElement;
  private nowMark: HTMLElement;
  private yearEl: HTMLElement;
  /** the year and era for a screen reader: said once the year rests, and at most every SAY_PLAY_MS while playing */
  private sayEl: HTMLElement;
  private sayTimer = 0;
  private saidAt = 0;
  private eraEl: HTMLButtonElement;
  private rulerEl: HTMLElement;
  private playBtn: HTMLButtonElement;
  private speedBtn: HTMLButtonElement;
  private detailBtn: HTMLButtonElement;
  private rows: Row[] = [];
  /** `--line-n`, cached until the next measure() */
  private lineN?: number;
  private sections: { era: Era; el: HTMLElement }[] = [];
  private active = -1;
  private selected: string | null = null;
  /** the card's event (its row marked; kept through a rebuild) */
  private marked: string | null = null;
  private open = new Set<string>();
  private chapter: Chapter | null = null;
  /** play's speed (e2e sets it) */
  private speed = 1;
  /** the era last shown in the readout ('__init__': repaint it) */
  private lastEraId: string | undefined = '__init__';
  year: Year = 0;
  playing = false;
  /** bumped on every play/stop, so a stop and restart within one frame leaves only the newest scroll loop running */
  private playRun = 0;
  /** a view or page lies over the stream (set by the shell): its scrolling then is layout, not reading */
  covered = false;
  // scrolling: who moved the stream, and what waits on it
  /** a scroll position set by the app (not the reader): its scroll event must not move the year again */
  private expect = NaN;
  /** the frame a scroll waits for (0: none queued) */
  private raf = 0;
  /** the timer of the reader's pause (SETTLE_MS) */
  private settle = 0;
  /** the reader moved the stream (wheel, touch, keys, the ruler, an entry): the map follows what they read. A year set
   * by the app (a card, a lesson, a story) ends it, so the camera is not pulled away from what the app shows. */
  private reading = false;
  /** an entry marked on the map by reading (cleared when the app sets the year itself) */
  private reached = false;
  /** every chronicle entry (detailed) or the key events and map changes only (simple) */
  detail = load<boolean>('anDetail', true, v => typeof v === 'boolean');
  onYear: (y: Year, final: boolean) => void = () => {};
  /** an entry's "more" — its full card */
  onEvent: (e: HistEvent) => void = () => {};
  onEra: (eraId: string) => void = () => {};
  /** an episode of an era's opening — read it */
  onEpisode: (ep: Episode) => void = () => {};
  onPlay: (on: boolean) => void = () => {};
  onRender: (y: Year) => void = () => {};
  onChapter: (c: Chapter) => void = () => {};
  onDetail: (on: boolean) => void = () => {};
  /** the entry at the "now" line changed (null at an era's opening); `settled` once the reader pauses on it */
  onReach: (e: HistEvent | null, settled: boolean) => void = () => {};

  constructor() {
    // (the readout changes every frame while reading or playing: it is not itself a live region)
    this.yearEl = h('div', { class: 'tl-year' });
    this.sayEl = h('p', { class: 'sr-only', 'aria-live': 'polite' });
    this.eraEl = h('button', { type: 'button', class: 'tl-era', onclick: () => { const e = eraAt(this.year); if (e) this.onEra(e.id); } });
    this.rulerEl = h('div', { class: 'tl-ruler' });
    this.playBtn = iconBtn('play', t('play'), () => this.setPlaying(!this.playing), 'tl-play');
    this.speedBtn = h('button', {
      type: 'button', class: 'ib tl-speed',
      onclick: () => { this.speed = SPEEDS[(SPEEDS.indexOf(this.speed) + 1) % SPEEDS.length]; this.labelSpeed(); },
    });
    this.labelSpeed();
    this.detailBtn = h('button', { type: 'button', class: 'ib tl-detail', 'aria-pressed': 'false', onclick: () => this.setDetail(!this.detail, true) });
    this.head = h('div', { class: 'tl-head' },
      h('div', { class: 'tl-now' }, this.eraEl, this.yearEl),
      this.rulerEl,
      h('div', { class: 'tl-ctl' },
        iconBtn('prev', t('prevStop'), () => this.step(-1), 'tl-prev'), this.playBtn, iconBtn('next', t('nextStop'), () => this.step(1), 'tl-next'),
        this.speedBtn, this.detailBtn));

    this.segs = h('div', { class: 'an-segs' });
    this.chaps = h('div', { class: 'an-chaps' });
    this.thumb = h('i', { class: 'an-thumb' });
    this.nowMark = h('i', { class: 'an-ruler-now' });
    this.ruler = h('div', { class: 'an-ruler', role: 'slider', tabindex: 0, 'aria-label': t('era'), 'aria-valuemin': -2_000_000, 'aria-valuemax': YEAR_MAX },
      this.segs, this.thumb, this.nowMark);
    this.stream = h('div', { class: 'an-stream', tabindex: -1 });
    this.el = h('div', { class: 'annals' }, this.ruler, this.chaps, this.stream, h('i', { class: 'an-line', 'aria-hidden': 'true' }), this.sayEl);

    this.stream.addEventListener('scroll', () => this.onScroll(), { passive: true });
    for (const ev of ['wheel', 'touchstart'] as const) this.stream.addEventListener(ev, () => { this.reading = true; this.setPlaying(false); }, { passive: true });
    for (const ev of ['pointerdown', 'keydown'] as const) this.stream.addEventListener(ev, () => { this.reading = true; }, { passive: true });
    this.bindRuler();
    new ResizeObserver(() => this.measure(true)).observe(this.stream);
    this.setDetail(this.detail);
  }

  // ------------------------------------------------------------------------------------------------ the stream

  private build(): void {
    const events = EVENTS.filter(e => e.scope === 'china' && (this.detail || e.source !== 'chronicle' || e.mapChange))
      .sort((a, b) => a.year - b.year || a.weight - b.weight);
    const eras = ERAS.filter(e => e.scope === 'china' && (e.lane ?? 0) === 0).sort((a, b) => a.start - b.start);
    this.rows = [];
    this.sections = [];
    let k = 0;
    const out: HTMLElement[] = [h('div', { class: 'an-pad' })];
    for (const [i, era] of eras.entries()) {
      const until = eras[i + 1]?.start ?? Infinity;
      const head = h('header', { class: 'an-era-h' },
        h('h2', {}, h('button', { type: 'button', class: 'an-era-n', text: tr(era.name, lang), onclick: () => this.onEra(era.id) })),
        h('span', { text: `${formatYear(era.start, lang)} – ${era.end >= YEAR_MAX ? '' : formatYear(era.end, lang)}` }));
      const sec = h('section', { class: 'an-era', style: `--c:${era.color};${inkVars(era.color)}`, 'data-era': era.id }, head,
        era.summary ? h('p', { class: 'an-era-sum', text: tr(era.summary, lang) }) : null,
        this.episodes(era));
      this.rows.push({ year: era.start, el: head, era, top: 0 });
      // the entries of the era's years (earlier ones open the first era)
      while (k < events.length && events[k].year < until) {
        const e = events[k++];
        const el = this.entry(e);
        sec.append(el);
        this.rows.push({ year: e.year, el, e, top: 0 });
      }
      this.sections.push({ era, el: sec });
      out.push(sec);
    }
    out.push(h('div', { class: 'an-tail' }));
    this.stream.replaceChildren(...out);
    this.chaps.replaceChildren(...CHAPTERS.map(c => h('button', {
      type: 'button', tabindex: -1, class: 'tl-ch' + (c === this.chapter ? ' cur' : ''), 'data-tl-chapter': c.id,
      title: `${t('pathChapterN', { n: c.n })} · ${tr(c.title, lang)}`, text: String(c.n),
      onclick: () => this.onChapter(c),
    })));
    this.active = -1;
    this.measure(false);
  }

  /** An era's episodes (篇章), read one question at a time: the way in to learning it. */
  private episodes(era: Era): HTMLElement | null {
    const eps = eraEpisodes(era.id);
    if (!eps.length) return null;
    return h('nav', { class: 'an-eps', 'aria-label': `${tr(era.name, lang)} · ${t('epList')}` },
      h('p', { class: 'an-eps-k', text: `${t('epList')} · ${t('epCount', { n: eps.length })}` }),
      ...eps.map((ep, i) => h('button', { type: 'button', class: 'an-ep', 'data-ep': ep.id, onclick: () => this.onEpisode(ep) },
        h('b', { class: 'an-ep-n', text: String(i + 1) }),
        h('span', { class: 'an-ep-t' }, h('strong', { text: tr(ep.title, lang) }), h('small', { text: tr(ep.question, lang) })))));
  }

  private entry(e: HistEvent): HTMLElement {
    const key = e.source !== 'chronicle';
    const head = h('button', { type: 'button', class: 'an-e-h', 'aria-expanded': 'false' },
      h('time', { text: formatYear(e.year, lang, { short: true }) }),
      h('span', { class: 'an-e-t', text: tr(e.title, lang) }));
    const el = h('article', { class: `an-e w${e.weight}` + (key ? ' key' : '') + (e.id === this.marked ? ' sel' : ''), 'data-id': e.id, style: `--k:var(--k-${e.kind})` }, head,
      key ? h('p', { class: 'an-e-sum', text: tr(e.summary, lang) }) : null);
    head.addEventListener('click', () => {
      const on = !this.open.has(e.id);
      if (on) this.open.add(e.id); else this.open.delete(e.id);
      this.fill(el, e, on);
      // reading it: the entry comes to the "now" line (the year and the map with it)
      if (on) this.goTo(e, true);
    });
    if (this.open.has(e.id)) this.fill(el, e, true);
    return el;
  }

  /** An entry opened in place: the summary (for a one-line entry), key points, people, and its full card. */
  private fill(el: HTMLElement, e: HistEvent, on: boolean): void {
    el.classList.toggle('open', on);
    el.querySelector('.an-e-h')!.setAttribute('aria-expanded', String(on));
    el.querySelector('.an-e-more')?.remove();
    if (on) {
      el.append(h('div', { class: 'an-e-more' },
        e.source === 'chronicle' ? h('p', { class: 'an-e-sum', text: tr(e.summary, lang) }) : null,
        e.points.length ? h('ul', { class: 'an-e-pts' }, ...e.points.map(p => h('li', { text: tr(p, lang) }))) : null,
        e.people?.length ? h('p', { class: 'an-e-ppl', text: e.people.map(p => tr(p, lang)).join(' · ') }) : null,
        h('div', { class: 'an-e-foot' },
          h('span', { class: 'an-kind', text: kindName(e.kind) }),
          h('button', { type: 'button', class: 'an-more', text: `${t('anMore')} ›`, onclick: () => this.onEvent(e) }))));
    }
    if (el.isConnected) this.measure(true);
  }

  /** Row positions and the ruler, after a build, a resize or an entry opening. `keep` holds the year at the line. */
  private measure(keep: boolean): void {
    this.lineN = undefined;
    if (!this.rows.length) return;
    for (const r of this.rows) r.top = r.el.offsetTop;
    const H = this.stream.scrollHeight || 1, rh = this.ruler.clientHeight;
    this.segs.replaceChildren(...this.sections.map(s => {
      const top = s.el.offsetTop / H, hgt = s.el.offsetHeight / H, name = tr(s.era.short, lang);
      const seg = h('i', { class: 'an-seg', style: `top:${(top * 100).toFixed(3)}%;height:${(hgt * 100).toFixed(3)}%;--c:${s.era.color};${onFillVars(s.era.color, SEG_ALPHA)}`, title: tr(s.era.name, lang) },
        h('span', { text: name }));
      // a segment too short for its name shows the colour only
      if (hgt * rh < name.length * (lang === 'zh' ? 13 : 7) + 8) seg.firstElementChild!.remove();
      return seg;
    }));
    // the chapter numbers beside the ruler, at their first year, kept whole inside the column and never on top of one
    // another: where chapters crowd (the first two share a sliver of the stream) a disc moves down just enough to clear
    // the one above, and from the foot back up if that runs out of room
    const discs = [...this.chaps.children as HTMLCollectionOf<HTMLElement>];
    const r = CHAP_DISC / 2, gap = Math.min(CHAP_DISC + 2, (rh - CHAP_DISC) / Math.max(1, discs.length - 1));
    const at = discs.map(b => (this.topOf(CHAPTERS.find(x => x.id === b.dataset.tlChapter)!.span[0]) / H) * rh);
    for (let i = 0; i < at.length; i++) at[i] = Math.max(at[i], i ? at[i - 1] + gap : r);
    for (let i = at.length - 1; i >= 0; i--) at[i] = Math.min(at[i], i < at.length - 1 ? at[i + 1] - gap : rh - r);
    discs.forEach((b, i) => { b.style.top = `${Math.max(r, at[i]).toFixed(1)}px`; });
    // (scrollTo paints the ruler too)
    if (keep) this.scrollTo(this.year); else this.paintRuler();
  }

  /** where on the stream the "now" line sits (px from its top) */
  private lineAt(): number {
    // --line-n changes only with a breakpoint, which comes with a resize and so a measure(): read once per measure, as
    // getComputedStyle on a scroll or a set forces a style pass over the whole list (~0.9 s at boot)
    this.lineN ??= parseFloat(getComputedStyle(this.el).getPropertyValue('--line-n')) || LINE_N_DEFAULT;
    return (this.stream.clientHeight * this.lineN) / 100;
  }

  /** The stream position of a year: the selected entry's own row when it is of that year, else between two rows. */
  private topOf(y: Year): number {
    if (!this.rows.length) return 0;
    const sel = this.selected ? this.rows.find(r => r.e?.id === this.selected) : undefined;
    if (sel && sel.year === y) return sel.top;
    let lo = 0, hi = this.rows.length - 1;
    if (y <= this.rows[0].year) return this.rows[0].top;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.rows[m].year <= y) lo = m; else hi = m - 1; }
    // the first row of the year itself
    while (lo > 0 && this.rows[lo - 1].year === y) lo--;
    const a = this.rows[lo], b = this.rowAfter(lo, r => r.year > a.year);
    if (!b || a.year === y) return a.top;
    return a.top + ((y - a.year) / (b.year - a.year)) * (b.top - a.top);
  }

  /** The first row after row `i` that passes `ok` (no copy of the ~1,000 rows: this runs on every scroll frame). */
  private rowAfter(i: number, ok: (r: Row) => boolean): Row | undefined {
    for (let j = i + 1; j < this.rows.length; j++) if (ok(this.rows[j])) return this.rows[j];
    return undefined;
  }

  private scrollTo(y: Year): void {
    const top = Math.max(0, Math.round(this.topOf(y) - this.lineAt() + LINE_NUDGE));
    if (Math.abs(top - this.stream.scrollTop) >= 1) {
      this.expect = top;
      this.stream.scrollTop = top;
    }
    // (also when the stream is already there: a rebuilt stream has no row marked at the line yet)
    this.paintRuler();
    this.markActive();
  }

  private paintRuler(): void {
    const H = this.stream.scrollHeight || 1;
    this.thumb.style.top = `${(this.stream.scrollTop / H) * 100}%`;
    this.thumb.style.height = `${(this.stream.clientHeight / H) * 100}%`;
    this.nowMark.style.top = `${((this.stream.scrollTop + this.lineAt()) / H) * 100}%`;
  }

  /** The row at the "now" line. */
  private rowAtLine(): number {
    const line = this.stream.scrollTop + this.lineAt();
    let lo = 0, hi = this.rows.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.rows[m].top <= line) lo = m; else hi = m - 1; }
    return lo;
  }

  private markActive(): number {
    const i = this.rowAtLine();
    if (i !== this.active) {
      this.rows[this.active]?.el.classList.remove('now');
      this.active = i;
      this.rows[i]?.el.classList.add('now');
    }
    return i;
  }

  // ------------------------------------------------------------------------------------------------ reading moves time

  private onScroll(): void {
    if (this.raf) return;
    this.raf = requestAnimationFrame(() => {
      this.raf = 0;
      this.paintRuler();
      // the app's own scroll (set, a resize) has already set the year; so has whatever covers the stream (a card, a page)
      const ours = Math.abs(this.stream.scrollTop - this.expect) < 2 || this.covered;
      this.expect = NaN;
      if (ours) return;
      const before = this.active;
      const i = this.markActive();
      const line = this.stream.scrollTop + this.lineAt();
      const a = this.rows[i], b = this.rowAfter(i, r => r.top > a.top);
      // between two rows the year runs on, so the borders change as you read and not only at the entries
      const f = b ? clamp01((line - a.top) / Math.max(1, b.top - a.top)) : 0;
      const y = clampYear(b ? a.year + (b.year - a.year) * f : a.year);
      if (y !== this.year) { this.year = y; this.render(); this.onYear(y, false); }
      const follow = this.reading || this.playing;
      if (i !== before && follow) this.reach(a.e ?? null, false);
      clearTimeout(this.settle);
      this.settle = window.setTimeout(() => {
        this.onYear(this.year, true);
        if (follow) this.reach(this.rows[this.active]?.e ?? null, true);
      }, this.playing ? 0 : SETTLE_MS);
    });
  }

  private reach(e: HistEvent | null, settled: boolean): void {
    this.reached = !!e;
    this.onReach(e, settled);
  }

  /** Drops a pending "the reader paused here" (the user took the map: the camera is theirs now). */
  cancelSettle(): void { clearTimeout(this.settle); }

  /** Brings an entry to the "now" line: its year on the map. */
  goTo(e: HistEvent, emit = false): void {
    this.selected = e.id;
    this.reading = true;
    const r = this.rows.find(x => x.e?.id === e.id);
    this.year = clampYear(e.year);
    this.render();
    if (r) {
      this.expect = NaN;
      this.stream.scrollTo({ top: Math.max(0, r.top - this.lineAt() + LINE_NUDGE), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    if (emit) this.onYear(this.year, true);
  }

  // ------------------------------------------------------------------------------------------------ the old timeline's interface

  /** Sets the year (from the user when `emit`, otherwise from the app): the stream scrolls to it. */
  set(y: Year, final: boolean, emit = true): void {
    y = clampYear(y);
    this.reading = false;
    // the app shows something of its own now: the entry marked by reading steps back
    if (this.reached && !this.playing) this.reach(null, false);
    const changed = y !== this.year;
    this.year = y;
    this.scrollTo(y);
    this.render();
    if (emit && (changed || final)) this.onYear(y, final);
  }

  /** Marks an event (the card's): its row is the one brought to the line for its year. */
  select(id: string | null): void {
    this.selected = this.marked = id;
    for (const r of this.rows) if (r.e) r.el.classList.toggle('sel', r.e.id === id);
    const r = id ? this.rows.find(x => x.e?.id === id) : undefined;
    if (r && r.year === this.year) this.scrollTo(this.year);
  }

  /** The next / previous entry. */
  step(dir: 1 | -1): void {
    this.setPlaying(false);
    const ents = this.rows.filter(r => r.e);
    const next = dir > 0 ? ents.find(r => r.year > this.year) : [...ents].reverse().find(r => r.year < this.year);
    if (next) this.set(next.year, true);
  }

  setPlaying(on: boolean): void {
    if (on === this.playing) return;
    this.playing = on;
    const run = ++this.playRun;
    setIcon(this.playBtn, on ? 'pause' : 'play');
    this.labelPlay();
    this.el.classList.toggle('playing', on);
    this.onPlay(on);
    if (!on) { clearTimeout(this.settle); this.onYear(this.year, true); return; }
    let last = 0, pos = NaN, at = NaN;
    const tick = (now: number) => {
      if (!this.playing || run !== this.playRun) return;
      const dt = last ? Math.min(PLAY_MAX_DT, (now - last) / 1000) : 0;
      last = now;
      // (the browser snaps scrollTop to whole pixels, and a frame's step is under one at 0.5× or on a 120 Hz screen: the
      // position runs on in `pos`, and starts again from wherever the reader moved the stream)
      if (this.stream.scrollTop !== at) pos = this.stream.scrollTop;
      pos += dt * PLAY_PX_S * this.speed;
      this.stream.scrollTop = Math.round(pos);
      at = this.stream.scrollTop;
      // the end of the stream: it no longer follows
      if (dt && at < pos - 1) { this.setPlaying(false); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /** Simple: key events and map changes; detailed: every chronicle entry. */
  setDetail(on: boolean, remember = false): void {
    this.detail = on;
    this.el.classList.toggle('detail', on);
    this.detailBtn.setAttribute('aria-pressed', String(on));
    this.detailBtn.classList.toggle('on', on);
    this.detailBtn.textContent = t(on ? 'anAll' : 'anKey');
    this.detailBtn.title = t('anDetailTitle');
    if (remember) save('anDetail', on);
    this.build();
    this.scrollTo(this.year);
    this.onDetail(on);
  }

  /** The chapter being learned: marked beside the ruler. */
  setChapter(c: Chapter | null): void {
    this.chapter = c;
    for (const b of this.chaps.children as HTMLCollectionOf<HTMLElement>) b.classList.toggle('cur', b.dataset.tlChapter === c?.id);
  }

  private render(): void {
    const y = this.year;
    this.yearEl.textContent = formatYear(y, lang);
    const era = eraAt(y);
    if (era?.id !== this.lastEraId) {
      this.lastEraId = era?.id;
      this.eraEl.textContent = era ? tr(era.name, lang) : '';
      // (the title is text: the era colour darkened, or on the dark panel lightened, to AA contrast)
      const c = era?.color ?? '#888';
      this.eraEl.style.setProperty('--c-tx', readableOn(c, PANEL_LIGHT));
      this.eraEl.style.setProperty('--c-tx-d', readableOn(c, [PANEL_DARK]));
      this.eraEl.hidden = !era;
    }
    const here = chapterAt(y).id;
    for (const b of this.chaps.children as HTMLCollectionOf<HTMLElement>) b.classList.toggle('here', b.dataset.tlChapter === here);
    // the orthodox reign era (年号) when known, else the curated ruler; rival regimes' eras in the tooltip
    const r = rulerAt(y), reign = reignAt(y);
    this.rulerEl.textContent = reign ? tr(reign.label, lang) : r ? tr(r.name, lang) : '';
    this.rulerEl.title = [this.rulerEl.textContent, ...regionalReignsAt(y).map(x => `${tr(x.regime, lang)}${lang === 'zh' ? '：' : ': '}${tr(x.reign.label, lang)}`)].filter(Boolean).join('\n');
    this.ruler.setAttribute('aria-valuenow', String(y));
    this.ruler.setAttribute('aria-valuetext', `${formatYear(y, lang)} ${era ? tr(era.name, lang) : ''}`);
    this.say();
    this.onRender(y);
  }

  /** Announces the year once it rests (SAY_REST_MS), or every SAY_PLAY_MS at most during play. The ruler slider speaks
   * its own value while it has focus, so nothing is added then. */
  private say(): void {
    // (play renders every frame: its pending announcement is kept, not pushed back by each frame)
    if (this.playing && this.sayTimer) return;
    clearTimeout(this.sayTimer);
    const wait = this.playing ? Math.max(SAY_REST_MS, this.saidAt + SAY_PLAY_MS - performance.now()) : SAY_REST_MS;
    this.sayTimer = window.setTimeout(() => {
      this.sayTimer = 0;
      if (document.activeElement === this.ruler) return;
      const era = eraAt(this.year);
      const text = `${era ? `${tr(era.name, lang)} ` : ''}${formatYear(this.year, lang)}`;
      if (text === this.sayEl.textContent) return;
      this.sayEl.textContent = text;
      this.saidAt = performance.now();
    }, wait);
  }

  relabel(): void {
    this.lastEraId = '__init__';
    this.ruler.setAttribute('aria-label', t('era'));
    for (const [c, k] of [['.tl-prev', 'prevStop'], ['.tl-next', 'nextStop']] as const) { const b = this.head.querySelector<HTMLElement>(c)!; b.title = t(k); b.setAttribute('aria-label', t(k)); }
    this.labelPlay();
    this.labelSpeed();
    this.setDetail(this.detail);
    this.render();
  }

  private labelPlay(): void { this.playBtn.title = this.playBtn.ariaLabel = t(this.playing ? 'pause' : 'play'); }

  private labelSpeed(): void {
    this.speedBtn.textContent = `${this.speed}×`;
    this.speedBtn.title = t('speed');
    this.speedBtn.setAttribute('aria-label', `${t('speed')} ${this.speed}×`);
  }

  // ------------------------------------------------------------------------------------------------ the ruler

  private bindRuler(): void {
    let drag = false;
    const to = (cy: number) => {
      const r = this.ruler.getBoundingClientRect();
      this.stream.scrollTop = clamp01((cy - r.top) / r.height) * this.stream.scrollHeight - this.lineAt();
    };
    this.ruler.addEventListener('pointerdown', e => { drag = true; this.reading = true; this.setPlaying(false); this.ruler.setPointerCapture(e.pointerId); to(e.clientY); });
    this.ruler.addEventListener('pointermove', e => { if (drag) to(e.clientY); });
    const end = () => { drag = false; };
    this.ruler.addEventListener('pointerup', end);
    this.ruler.addEventListener('pointercancel', end);
    // keyboard: an era at a time (Page / arrows), or the whole span (Home / End)
    this.ruler.addEventListener('keydown', e => {
      const eras = this.sections.map(s => s.era.start);
      const cur = eras.filter(y => y <= this.year).length - 1;
      let y: Year | undefined;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight') y = eras[Math.min(eras.length - 1, cur + 1)];
      else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') y = eras[Math.max(0, this.year > eras[cur] ? cur : cur - 1)];
      else if (e.key === 'Home') y = eras[0];
      else if (e.key === 'End') y = this.rows[this.rows.length - 1].year;
      if (y === undefined) return;
      e.preventDefault();
      e.stopPropagation();
      this.set(y, true);
      this.reading = true;
      this.reach(this.rows[this.markActive()]?.e ?? null, true);
    });
  }
}
