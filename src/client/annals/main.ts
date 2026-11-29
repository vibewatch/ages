import { Atlas } from '../scene/atlas.ts';
import { formatArea, realmArea } from '../../shared/data/areas.ts';
import { reignAt } from '../../shared/data/corpus.ts';
import { ERAS } from '../../shared/data/eras.ts';
import { EVENTS } from '../../shared/data/events.ts';
import { tr } from '../../shared/data/i18n.ts';
import { PLACE, placeName } from '../../shared/data/places.ts';
import { snapshotAt } from '../../shared/data/territories.ts';
import type { Era, HistEvent, I18n, Lang, Place, Year } from '../../shared/data/types.ts';
import { eraAt, formatYear } from '../../shared/lib/timeline.ts';
import { kindName, lang, setLang } from '../lib/i18n.ts';
import { fill, h } from '../ui/dom.ts';

/**
 * Prototype of the annals layout (docs/design/annals.md): the map and one column. The column is the chronicle itself —
 * reading down it moves through time and the map follows; a slim dynasty ruler on its edge is the whole span at a
 * glance for long jumps. Textbook, themes and quizzes are lenses over the same chronicle. Covers 战国 to 东汉.
 */

const RANGE: [Year, Year] = [-475, 220];

type LensId = 'all' | 'book' | 'reform';
const LENSES: { id: LensId; name: I18n; keep: (e: HistEvent) => boolean }[] = [
  { id: 'all', name: { zh: '全史', en: 'All history' }, keep: () => true },
  { id: 'book', name: { zh: '课本', en: 'Textbook' }, keep: e => e.curriculum.length > 0 || e.weight === 1 },
  { id: 'reform', name: { zh: '专题 · 变法', en: 'Theme · Reforms' }, keep: e => e.kind === 'reform' },
];

const L = (zh: string, en: string): I18n => ({ zh, en });
const UI = {
  brand: L('长河', 'Ages'),
  search: L('搜索事件、人物、地名', 'Search events, people, places'),
  play: L('播放', 'Play'), pause: L('暂停', 'Pause'),
  points: L('要点', 'Key points'), people: L('人物', 'People'), site: L('地点', 'Where'),
  full: L('在完整版中打开', 'Open in the full app'),
  back: L('返回编年', 'Back to the annals'),
  names: L('历代名称', 'Names through the ages'),
  here: L('在此发生', 'What happened here'),
  area: L('疆域', 'Realm'),
  proto: L('原型 · 战国至东汉', 'Prototype · Warring States to Eastern Han'),
};
const u = (k: keyof typeof UI) => tr(UI[k], lang);

/** one row of the stream: an era's opening (a chapter divider) or an entry */
interface Row { year: Year; el: HTMLElement; e?: HistEvent; era?: Era; top: number }

class Annals {
  private atlas: Atlas;
  private col: HTMLElement;
  private stream: HTMLElement;
  private ruler: HTMLElement;
  private rulerSegs: HTMLElement;
  private thumb: HTMLElement;
  private lineMark: HTMLElement;
  private nowEra: HTMLElement;
  private nowYear: HTMLElement;
  private nowReign: HTMLElement;
  private nowArea: HTMLElement;
  private playBtn: HTMLButtonElement;
  private lensBar: HTMLElement;
  private page: HTMLElement;
  private rows: Row[] = [];
  private sections: { era: Era; el: HTMLElement }[] = [];
  private lens: LensId = 'all';
  private active = -1;
  private year: Year = -356;
  private settle = 0;
  private playing = false;
  private phone = matchMedia('(max-width: 760px)');

  constructor(root: HTMLElement, stage: HTMLElement) {
    this.atlas = new Atlas(stage, new URLSearchParams(location.search).has('lowfx'));
    document.documentElement.dataset.map = 'atlas';

    this.nowEra = h('b', { class: 'an-now-era' });
    this.nowYear = h('span', { class: 'an-now-year' });
    this.nowReign = h('span', { class: 'an-now-reign' });
    this.nowArea = h('span', { class: 'an-now-area' });
    this.playBtn = h('button', { type: 'button', class: 'an-play', onclick: () => this.setPlaying(!this.playing) }) as HTMLButtonElement;
    this.lensBar = h('div', { class: 'an-lenses', role: 'tablist' });
    this.stream = h('div', { class: 'an-stream', tabindex: 0 });
    this.rulerSegs = h('div', { class: 'an-ruler-segs' });
    this.thumb = h('i', { class: 'an-thumb' });
    this.lineMark = h('i', { class: 'an-ruler-now' });
    this.ruler = h('div', { class: 'an-ruler', 'aria-hidden': 'true' }, this.rulerSegs, this.thumb, this.lineMark);
    this.page = h('div', { class: 'an-page', hidden: true });

    const search = h('input', { class: 'an-q', type: 'search', placeholder: u('search'), 'aria-label': u('search') }) as HTMLInputElement;
    search.addEventListener('keydown', e => { if (e.key === 'Enter') this.find(search.value); });
    const langBtn = h('button', { type: 'button', class: 'an-ib', text: lang === 'zh' ? 'EN' : '中', onclick: () => this.toggleLang(langBtn) });
    const grip = h('button', { type: 'button', class: 'an-grip', 'aria-label': 'sheet' });

    this.col = h('aside', { class: 'an-col', 'data-sheet': 'half' },
      grip,
      h('header', { class: 'an-head' },
        h('div', { class: 'an-brand' }, h('i', { class: 'an-seal', text: '长' }), h('span', { text: u('brand') })),
        search, langBtn),
      h('div', { class: 'an-now' },
        h('div', { class: 'an-now-main' }, this.nowEra, this.nowYear, this.playBtn),
        h('div', { class: 'an-now-sub' }, this.nowReign, this.nowArea)),
      this.lensBar,
      h('div', { class: 'an-body' }, this.ruler, this.stream, h('i', { class: 'an-line', 'aria-hidden': 'true' })),
      this.page,
      h('p', { class: 'an-proto', text: u('proto') }));
    root.append(this.col);

    this.bindSheet(grip);
    this.stream.addEventListener('scroll', () => this.onScroll(), { passive: true });
    for (const ev of ['wheel', 'touchstart', 'pointerdown'] as const) this.stream.addEventListener(ev, () => this.setPlaying(false), { passive: true });
    this.stream.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'j') { this.step(1); e.preventDefault(); }
      if (e.key === 'ArrowUp' || e.key === 'k') { this.step(-1); e.preventDefault(); }
    });
    this.bindRuler();
    new ResizeObserver(() => { this.measure(); this.inset(); }).observe(this.stream);
    this.phone.addEventListener('change', () => this.inset());
    this.atlas.onPin = e => this.goTo(e, true);
    this.atlas.onPlace = p => this.showPlace(p);
  }

  async start(): Promise<void> {
    await this.atlas.init(this.year, lang);
    this.atlas.setSurface('atlas');
    this.atlas.setLang(lang);
    this.build();
    document.getElementById('an-loading')?.remove();
    const first = this.rows.findIndex(r => r.e?.id === 'shangyang' || (r.e && r.year >= this.year));
    this.stream.scrollTop = Math.max(0, this.rows[first]?.top - this.lineAt() + 6);
    this.onScroll();
    this.paintNow();
    this.inset();
  }

  // ------------------------------------------------------------------------------------------------ the stream

  private build(): void {
    const keep = LENSES.find(l => l.id === this.lens)!.keep;
    const events = EVENTS.filter(e => e.scope === 'china' && e.year >= RANGE[0] && e.year <= RANGE[1] && keep(e))
      .sort((a, b) => a.year - b.year || a.weight - b.weight);
    const eras = ERAS.filter(e => e.scope === 'china' && (e.lane ?? 0) === 0 && e.end > RANGE[0] && e.start < RANGE[1]).sort((a, b) => a.start - b.start);
    this.rows = [];
    this.sections = [];
    const frag: HTMLElement[] = [];
    for (const [i, era] of eras.entries()) {
      const until = eras[i + 1]?.start ?? RANGE[1] + 1;
      const head = h('header', { class: 'an-era-h' },
        h('h2', { text: tr(era.name, lang) }),
        h('span', { text: `${formatYear(Math.max(era.start, RANGE[0]), lang)} – ${formatYear(era.end, lang)}` }));
      const sum = h('p', { class: 'an-era-sum', text: tr(era.summary, lang) });
      const sec = h('section', { class: 'an-era', style: `--c:${era.color}`, 'data-era': era.id }, head, sum);
      this.rows.push({ year: Math.max(era.start, RANGE[0]), el: head, era, top: 0 });
      for (const e of events.filter(x => x.year >= Math.max(era.start, i ? era.start : -Infinity) && x.year < until)) {
        const el = this.entry(e);
        sec.append(el);
        this.rows.push({ year: e.year, el, e, top: 0 });
      }
      this.sections.push({ era, el: sec });
      frag.push(sec);
    }
    frag.unshift(h('div', { class: 'an-pad' }));
    frag.push(h('div', { class: 'an-tail' }));
    this.stream.replaceChildren(...frag);
    this.lensBar.replaceChildren(...LENSES.map(l => h('button', {
      type: 'button', role: 'tab', class: 'an-lens' + (l.id === this.lens ? ' on' : ''), 'aria-selected': String(l.id === this.lens),
      text: tr(l.name, lang), onclick: () => this.setLens(l.id),
    })));
    this.playBtn.textContent = this.playing ? '❚❚' : '▶';
    this.playBtn.title = u(this.playing ? 'pause' : 'play');
    this.active = -1;
    this.measure();
  }

  private entry(e: HistEvent): HTMLElement {
    const curated = e.source !== 'chronicle';
    const el = h('article', { class: `an-e w${e.weight}` + (curated ? ' cur' : ''), 'data-id': e.id, style: `--k:var(--k-${e.kind})` },
      h('time', { text: formatYear(e.year, lang, { short: true }) }),
      h('div', { class: 'an-e-body' },
        h('h3', { text: tr(e.title, lang) }),
        curated ? h('p', { class: 'an-e-sum', text: tr(e.summary, lang) }) : null));
    el.addEventListener('click', ev => {
      if ((ev.target as HTMLElement).closest('a, button')) return;
      this.goTo(e, !el.classList.contains('open'));
    });
    return el;
  }

  /** Opens an entry in place: key points, people, where, and a link to the full app's card. */
  private expand(el: HTMLElement, e: HistEvent, on: boolean): void {
    el.classList.toggle('open', on);
    el.querySelector('.an-e-more')?.remove();
    if (on) {
      const place = e.place ? PLACE.get(e.place) : undefined;
      el.querySelector('.an-e-body')!.append(h('div', { class: 'an-e-more' },
        e.source === 'chronicle' ? h('p', { class: 'an-e-sum', text: tr(e.summary, lang) }) : null,
        e.points.length ? h('div', { class: 'an-sec' }, h('h4', { text: u('points') }), h('ul', {}, ...e.points.map(p => h('li', { text: tr(p, lang) })))) : null,
        e.people?.length ? h('div', { class: 'an-sec' }, h('h4', { text: u('people') }), h('div', { class: 'an-chips' }, ...e.people.map(p => h('span', { class: 'an-chip', text: tr(p, lang) })))) : null,
        place || e.site ? h('div', { class: 'an-sec' }, h('h4', { text: u('site') }),
          place ? h('button', { type: 'button', class: 'an-chip link', text: tr(placeName(place, e.year), lang), onclick: () => this.showPlace(place) })
            : h('span', { class: 'an-chip', text: tr(e.site, lang) })) : null,
        h('div', { class: 'an-meta' }, h('span', { class: 'an-kind', text: kindName(e.kind) }),
          h('a', { href: `./#e=${e.id}&lang=${lang}`, text: u('full') + ' ↗' }))));
    }
    this.measure();
  }

  /** where on the stream the "now" line sits (px from its top; --line-n % of its height): what crosses it is on the map */
  private lineAt(): number {
    return (this.stream.clientHeight * (parseFloat(getComputedStyle(this.col).getPropertyValue('--line-n')) || 30)) / 100;
  }

  private measure(): void {
    for (const r of this.rows) r.top = r.el.offsetTop;
    const H = this.stream.scrollHeight || 1;
    const segs = this.sections.map(s => {
      const top = s.el.offsetTop / H, height = s.el.offsetHeight / H;
      return h('button', {
        type: 'button', tabindex: -1, class: 'an-seg', style: `top:${(top * 100).toFixed(3)}%;height:${(height * 100).toFixed(3)}%;--c:${s.era.color}`,
        title: tr(s.era.name, lang),
      }, h('span', { text: tr(s.era.short, lang) }));
    });
    this.rulerSegs.replaceChildren(...segs);
    // a segment too short for its name shows the colour only
    const rh = this.ruler.clientHeight;
    this.sections.forEach((s, i) => {
      const px = (s.el.offsetHeight / H) * rh, need = tr(s.era.short, lang).length * (lang === 'zh' ? 13 : 7.5) + 10;
      (segs[i].firstElementChild as HTMLElement).hidden = px < need;
    });
    this.paintRuler();
  }

  private paintRuler(): void {
    const H = this.stream.scrollHeight || 1;
    this.thumb.style.top = `${(this.stream.scrollTop / H) * 100}%`;
    this.thumb.style.height = `${(this.stream.clientHeight / H) * 100}%`;
    this.lineMark.style.top = `${((this.stream.scrollTop + this.lineAt()) / H) * 100}%`;
  }

  // ------------------------------------------------------------------------------------------------ reading moves time

  private raf = 0;
  private onScroll(): void {
    if (this.raf) return;
    this.raf = requestAnimationFrame(() => {
      this.raf = 0;
      this.paintRuler();
      const line = this.stream.scrollTop + this.lineAt();
      let i = 0;
      while (i + 1 < this.rows.length && this.rows[i + 1].top <= line) i++;
      const a = this.rows[i], b = this.rows[i + 1];
      // between two rows the year runs on smoothly, so the borders change as you read, not only at the entries
      const f = b ? Math.min(1, Math.max(0, (line - a.top) / Math.max(1, b.top - a.top))) : 0;
      const y = Math.round(b ? a.year + (b.year - a.year) * f : a.year) || 1;
      if (y !== this.year) { this.year = y; this.atlas.queueYear(y); this.paintNow(); }
      if (i !== this.active) this.activate(i);
    });
  }

  private activate(i: number): void {
    this.rows[this.active]?.el.classList.remove('now');
    this.active = i;
    const r = this.rows[i];
    r.el.classList.add('now');
    this.atlas.select(r.e ?? null, false);
    // the camera follows once the reader pauses on an entry (or at once while playing)
    clearTimeout(this.settle);
    if (r.e) this.settle = window.setTimeout(() => this.follow(r.e!), this.playing ? 0 : 450);
  }

  /** Reading keeps the region in view: the camera glides to the entry at a reading distance (not a close-up) and a
   * gentle tilt, so the borders around it stay legible. */
  private follow(e: HistEvent): void {
    const p = this.atlas.view.pose();
    void this.atlas.flyTo({ lon: e.lon, lat: e.lat - 0.8, dist: Math.min(56, Math.max(34, p.dist)), tilt: 0.55, heading: p.heading }, this.playing ? 1.2 : 1.4);
  }

  private paintNow(): void {
    const y = this.year;
    const era = eraAt(y);
    this.nowEra.textContent = era ? tr(era.name, lang) : '';
    this.nowEra.style.setProperty('--c', era?.color ?? 'var(--ink)');
    this.nowYear.textContent = formatYear(y, lang);
    const rg = reignAt(y);
    this.nowReign.textContent = rg ? tr(rg.label, lang) : '';
    const snap = snapshotAt(y);
    const a = snap ? realmArea(snap.id) : 0;
    this.nowArea.textContent = a ? `${u('area')} ${formatArea(a, lang)}` : '';
  }

  /** Brings an entry to the "now" line (switching to the whole chronicle if the lens hides it) and opens it. */
  private goTo(e: HistEvent, open: boolean): void {
    this.hidePage();
    let r = this.rows.find(x => x.e?.id === e.id);
    if (!r && this.lens !== 'all') { this.setLens('all'); r = this.rows.find(x => x.e?.id === e.id); }
    if (!r) return;
    for (const x of this.rows) if (x.e && x !== r && x.el.classList.contains('open')) this.expand(x.el, x.e, false);
    this.expand(r.el, e, open);
    this.stream.scrollTo({ top: r.top - this.lineAt() + 6, behavior: 'smooth' });
  }

  private step(d: number): void {
    const ix = this.rows.map((r, i) => (r.e ? i : -1)).filter(i => i >= 0);
    const cur = ix.findIndex(i => i >= this.active);
    const next = this.rows[ix[Math.min(ix.length - 1, Math.max(0, (this.rows[this.active]?.e ? cur : cur - (d > 0 ? 1 : 0)) + d))]];
    if (next?.e) this.goTo(next.e, false);
  }

  private find(q: string): void {
    q = q.trim();
    if (!q) return;
    const e = EVENTS.find(x => x.scope === 'china' && x.year >= RANGE[0] && x.year <= RANGE[1] && (x.title.zh.includes(q) || x.title.en.toLowerCase().includes(q.toLowerCase())));
    if (e) this.goTo(e, true);
  }

  private setLens(id: LensId): void {
    if (id === this.lens) return;
    const y = this.year;
    this.lens = id;
    this.build();
    // stay at the same moment in history under the new lens
    const i = Math.max(0, this.rows.findIndex(r => r.year >= y) - 1);
    this.stream.scrollTop = this.rows[i].top - this.lineAt() + 6;
    this.onScroll();
  }

  // ------------------------------------------------------------------------------------------------ play

  private setPlaying(on: boolean): void {
    if (on === this.playing) return;
    this.playing = on;
    this.playBtn.textContent = on ? '❚❚' : '▶';
    this.playBtn.title = u(on ? 'pause' : 'play');
    if (!on) return;
    let last = 0;
    const tick = (now: number) => {
      if (!this.playing) return;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      const before = this.stream.scrollTop;
      this.stream.scrollTop += dt * 46;
      if (this.stream.scrollTop === before && dt) { this.setPlaying(false); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // ------------------------------------------------------------------------------------------------ the ruler

  private bindRuler(): void {
    let drag = false;
    const to = (cy: number) => {
      const r = this.ruler.getBoundingClientRect();
      const f = Math.min(1, Math.max(0, (cy - r.top) / r.height));
      this.stream.scrollTop = f * this.stream.scrollHeight - this.lineAt();
    };
    this.ruler.addEventListener('pointerdown', e => { drag = true; this.setPlaying(false); this.ruler.setPointerCapture(e.pointerId); to(e.clientY); });
    this.ruler.addEventListener('pointermove', e => { if (drag) to(e.clientY); });
    const end = () => { drag = false; };
    this.ruler.addEventListener('pointerup', end);
    this.ruler.addEventListener('pointercancel', end);
  }

  // ------------------------------------------------------------------------------------------------ a place page

  /** A drill-in page over the stream: a place's names through the ages and what happened there; back returns. */
  private showPlace(p: Place): void {
    const spans = [...(p.names ?? []), ...(p.periods ?? [])].sort((a, b) => a.from - b.from);
    const here = EVENTS.filter(e => e.scope === 'china' && e.year >= RANGE[0] && e.year <= RANGE[1] && (e.place === p.id || Math.hypot(e.lon - p.lon, e.lat - p.lat) < 0.25)).slice(0, 12);
    fill(this.page,
      h('button', { type: 'button', class: 'an-back', text: '← ' + u('back'), onclick: () => this.hidePage() }),
      h('h2', { text: tr(placeName(p, this.year), lang) }),
      p.modern ? h('p', { class: 'an-page-sub', text: tr(p.modern, lang) }) : null,
      spans.length ? h('div', { class: 'an-sec' }, h('h4', { text: u('names') }),
        h('ol', { class: 'an-names' }, ...spans.map(s => h('li', {}, h('time', { text: `${formatYear(s.from, lang, { short: true })}–${formatYear(s.to, lang, { short: true })}` }), h('span', { text: tr(s.name, lang) }))))) : null,
      here.length ? h('div', { class: 'an-sec' }, h('h4', { text: u('here') }),
        h('ul', { class: 'an-here' }, ...here.map(e => h('li', {}, h('button', { type: 'button', class: 'an-link', onclick: () => this.goTo(e, true) },
          h('time', { text: formatYear(e.year, lang, { short: true }) }), h('span', { text: tr(e.title, lang) })))))) : null);
    this.page.hidden = false;
    this.col.classList.add('paged');
  }

  private hidePage(): void {
    this.page.hidden = true;
    this.col.classList.remove('paged');
  }

  // ------------------------------------------------------------------------------------------------ layout

  /** Keeps the map centred in the part of the window the column leaves free. */
  private inset(): void {
    const r = this.col.getBoundingClientRect();
    if (this.phone.matches) this.atlas.view?.setInset(0, 0, innerHeight - r.top);
    else this.atlas.view?.setInset(0, innerWidth - r.left, 0);
  }

  /** Phone: the column is a bottom sheet (peek / half / full) on its grip. */
  private bindSheet(grip: HTMLElement): void {
    const order = ['peek', 'half', 'full'] as const;
    let y0 = 0;
    const set = (d: number) => {
      const i = order.indexOf(this.col.dataset.sheet as typeof order[number]);
      this.col.dataset.sheet = order[Math.max(0, Math.min(2, i + d))];
      setTimeout(() => { this.measure(); this.inset(); }, 260);
    };
    grip.addEventListener('pointerdown', e => { y0 = e.clientY; });
    grip.addEventListener('pointerup', e => {
      const dy = e.clientY - y0;
      if (Math.abs(dy) < 8) set(this.col.dataset.sheet === 'full' ? -1 : 1);
      else set(dy < 0 ? 1 : -1);
    });
  }

  private toggleLang(btn: HTMLElement): void {
    const l: Lang = lang === 'zh' ? 'en' : 'zh';
    setLang(l);
    this.atlas.setLang(l);
    btn.textContent = l === 'zh' ? 'EN' : '中';
    const y = this.year;
    this.build();
    const i = Math.max(0, this.rows.findIndex(r => r.year >= y) - 1);
    this.stream.scrollTop = this.rows[i].top - this.lineAt() + 6;
    this.paintNow();
    this.onScroll();
  }
}

const app = new Annals(document.getElementById('annals')!, document.getElementById('stage')!);
(window as unknown as { __annals: unknown }).__annals = app;
app.start().catch(err => {
  console.error(err);
  document.getElementById('an-loading')!.textContent = String(err);
});
