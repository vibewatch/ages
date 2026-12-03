import { ERAS } from '../../shared/data/eras.ts';
import { EPISODES } from '../../shared/data/episodes/index.ts';
import { EVENTS } from '../../shared/data/events.ts';
import { tr } from '../../shared/data/i18n.ts';
import { JOURNEYS, PEOPLE } from '../../shared/data/corpus.ts';
import { LESSONS } from '../../shared/data/lessons/index.ts';
import { unitOf } from '../../shared/data/curriculum.ts';
import { LIFE } from '../../shared/data/life.ts';
import { PLACES } from '../../shared/data/places.ts';
import { TRAILS } from '../../shared/data/trails.ts';
import { search, type Hit } from '../../shared/lib/search.ts';
import { formatYear } from '../../shared/lib/timeline.ts';
import { lang, t } from '../lib/i18n.ts';
import { h, icon } from './dom.ts';

const LIFE_SEARCH = LIFE.filter(l => !l.person);
/** lessons also found by their textbook unit's title */
const LESSON_SEARCH = LESSONS.map(l => ({ ...l, unitTitle: unitOf(l.book, l.unit)?.title }));

/** Bilingual search over years, events, eras, places, people, journeys, life items, lessons, trails and episodes with keyboard navigation. */
export class SearchBox {
  readonly el: HTMLElement;
  readonly input: HTMLInputElement;
  private list: HTMLElement;
  private hits: Hit[] = [];
  private cur = 0;
  onPick: (h: Hit) => void = () => {};

  constructor() {
    this.input = h('input', { type: 'search', class: 'q', placeholder: t('search'), 'aria-label': t('search'), autocomplete: 'off', spellcheck: 'false',
      role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': 'search-hits' });
    this.list = h('ul', { class: 'hits', id: 'search-hits', role: 'listbox', hidden: true });
    this.el = h('div', { class: 'search' }, icon('search'), this.input, this.list);
    this.input.addEventListener('input', () => this.update());
    this.input.addEventListener('focus', () => this.update());
    this.input.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== this.input) this.show(false); }, 150));
    this.input.addEventListener('keydown', e => {
      e.stopPropagation();
      // a pinyin IME composing: Enter commits the text, arrows pick a candidate, Esc cancels — none are ours
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'ArrowDown') { this.move(1); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { this.move(-1); e.preventDefault(); }
      else if (e.key === 'Enter') { const x = this.hits[this.cur]; if (x) this.pick(x); }
      else if (e.key === 'Escape') { this.input.value = ''; this.show(false); this.input.blur(); }
    });
  }

  private update(): void {
    const q = this.input.value.trim();
    this.hits = q ? search(q, {
      events: EVENTS,
      eras: ERAS,
      places: PLACES,
      people: PEOPLE,
      journeys: JOURNEYS,
      life: LIFE_SEARCH,
      lessons: LESSON_SEARCH,
      trails: TRAILS,
      episodes: EPISODES,
    }, 8) : [];
    this.cur = 0;
    if (!q) { this.show(false); return; }
    this.list.replaceChildren(...(this.hits.length ? this.hits.map((x, i) => h('li', {
      role: 'option', id: `search-hit-${i}`, class: i === this.cur ? 'cur' : '', 'aria-selected': String(i === this.cur),
      onmousedown: (e: Event) => { e.preventDefault(); this.pick(x); },
    }, h('span', { class: `ty ty-${x.type}`, 'aria-hidden': 'true', text: ({ year: '⏱', event: '◆', era: '▬', place: '●', person: '☺', journey: '⇢', life: '✦', lesson: '✎', trail: '⤳', episode: '❖' } as const)[x.type] }),
      h('span', { class: 'lb', text: tr(x.label, lang) }, 'sub' in x && x.sub ? h('small', { text: ' ' + tr(x.sub, lang) }) : null),
      'year' in x ? h('span', { class: 'yr', text: formatYear(x.year, lang, { short: true }) }) : null)) : [h('li', { class: 'none', text: t('noHits') })]));
    this.show(true);
  }

  /** Opens or closes the result list, keeping the combobox's state for screen readers. */
  private show(on: boolean): void {
    this.list.hidden = !on;
    this.input.setAttribute('aria-expanded', String(on));
    if (on && this.hits.length) this.input.setAttribute('aria-activedescendant', `search-hit-${this.cur}`);
    else this.input.removeAttribute('aria-activedescendant');
  }

  private move(d: number): void {
    if (!this.hits.length) return;
    this.cur = (this.cur + d + this.hits.length) % this.hits.length;
    [...this.list.children].forEach((c, i) => { c.classList.toggle('cur', i === this.cur); c.setAttribute('aria-selected', String(i === this.cur)); });
    this.input.setAttribute('aria-activedescendant', `search-hit-${this.cur}`);
  }

  private pick(x: Hit): void {
    this.show(false);
    this.input.value = '';
    this.input.blur();
    this.onPick(x);
  }

  relabel(): void {
    this.input.placeholder = t('search');
    this.input.setAttribute('aria-label', t('search'));
  }
}
