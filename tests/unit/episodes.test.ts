import { describe, expect, it } from 'vitest';
import { PERSON } from '../../src/shared/data/corpus.ts';
import { EPISODE, EPISODES, THEME, beatsOf, refsOf } from '../../src/shared/data/episodes/index.ts';
import { CHAPTERS } from '../../src/shared/data/chapters.ts';
import { ERAS } from '../../src/shared/data/eras.ts';
import { EVENT } from '../../src/shared/data/events.ts';
import type { I18n } from '../../src/shared/data/types.ts';

const texts = (x: I18n) => [x.zh, x.en];

describe('episodes', () => {
  it('have unique ids, a known era and a sane span', () => {
    expect(new Set(EPISODES.map(e => e.id)).size).toBe(EPISODES.length);
    for (const e of EPISODES) {
      expect(ERAS.some(x => x.id === e.era), e.id).toBe(true);
      expect(e.span[0] <= e.span[1], e.id).toBe(true);
      expect(e.maps.length, e.id).toBeGreaterThan(0);
    }
  });

  it('are written in both languages, naming the same events in each', () => {
    for (const e of EPISODES) {
      const all: I18n[] = [e.title, e.question, e.answer, ...beatsOf(e).map(b => b.text), ...e.maps.map(m => m.label),
        ...e.people.flatMap(p => [p.name, p.role]), ...e.terms.flatMap(t => [t.term, t.def]),
        ...e.sources.flatMap(s => [s.quote, s.cite, s.gloss]), ...e.checks.flatMap(c => [c.q, c.why, ...c.options])];
      for (const x of all) for (const s of texts(x)) expect(s?.trim().length, `${e.id}: ${x.zh}`).toBeGreaterThan(0);
      for (const b of beatsOf(e)) {
        expect(refsOf(b.text.zh).map(r => r.id), `${e.id}: ${b.text.zh.slice(0, 20)}`).toEqual(refsOf(b.text.en).map(r => r.id));
        // no broken markup
        for (const s of texts(b.text)) expect(s.replace(/\[\[[^|\]]+\|[^\]]+\]\]/g, ''), e.id).not.toMatch(/\[\[|\]\]/);
      }
    }
  });

  it('name only known events, and every named event is numbered on the map', () => {
    for (const e of EPISODES) {
      for (const id of e.events) expect(EVENT.has(id), `${e.id}: ${id}`).toBe(true);
      expect(new Set(e.events).size, e.id).toBe(e.events.length);
      for (const b of beatsOf(e)) for (const r of refsOf(b.text.zh)) expect(e.events, `${e.id}: ${r.id}`).toContain(r.id);
    }
  });

  it('keep their paragraph years and map states inside the time they cover', () => {
    for (const e of EPISODES) {
      const lo = Math.min(e.span[0], ...e.events.map(id => EVENT.get(id)!.year)), hi = Math.max(e.span[1], ...e.events.map(id => EVENT.get(id)!.year));
      for (const b of beatsOf(e)) if (b.year != null) expect(b.year >= lo && b.year <= hi, `${e.id}: ${b.year}`).toBe(true);
      for (const m of e.maps) expect(m.year >= lo && m.year <= hi, `${e.id}: map ${m.year}`).toBe(true);
    }
  });

  it('link people, themes and episodes that exist, causes and leads both ways', () => {
    for (const e of EPISODES) {
      for (const p of e.people) if (p.person) expect(PERSON.has(p.person), `${e.id}: ${p.person}`).toBe(true);
      for (const t of e.themes) expect(THEME.has(t), `${e.id}: ${t}`).toBe(true);
      for (const id of e.leads) { expect(EPISODE.has(id), `${e.id} → ${id}`).toBe(true); expect(EPISODE.get(id)!.causes, `${id} ← ${e.id}`).toContain(e.id); }
      for (const id of e.causes) { expect(EPISODE.has(id), `${e.id} ← ${id}`).toBe(true); expect(EPISODE.get(id)!.leads, `${id} → ${e.id}`).toContain(e.id); }
    }
  });

  // a lead starts or ends later than its cause (a long thematic episode may begin before it), and never ends before it starts
  it('lead forward in time, never back', () => {
    for (const e of EPISODES) for (const id of e.leads) {
      const b = EPISODE.get(id)!;
      expect((b.span[0] >= e.span[0] || b.span[1] >= e.span[1]) && b.span[1] > e.span[0], `${e.id} ${e.span} → ${id} ${b.span}`).toBe(true);
    }
  });

  it('tell their course inside their span, and sit in an era their span touches', () => {
    for (const e of EPISODES) {
      // background may reach back and impact forward; what happens in the course is within the episode's years
      for (const b of beatsOf(e)) if (b.part === 'course') for (const r of refsOf(b.text.zh)) {
        const y = EVENT.get(r.id)!.year;
        expect(y >= e.span[0] && y <= e.span[1], `${e.id} ${e.span}: ${r.id} ${y}`).toBe(true);
      }
      const era = ERAS.find(x => x.id === e.era)!;
      expect(e.span[1] >= era.start && e.span[0] <= era.end, `${e.id} ${e.span} in ${era.id}`).toBe(true);
    }
  });

  it('are reachable from the 课本 chapters, each chapter opening onto some', () => {
    for (const e of EPISODES) expect(CHAPTERS.some(c => c.eras.includes(e.era)), `${e.id}: ${e.era}`).toBe(true);
    for (const c of CHAPTERS) expect(EPISODES.some(e => c.eras.includes(e.era)), c.id).toBe(true);
  });

  it('cover every era of the history (the short Xin dynasty is told within the Han)', () => {
    for (const era of ERAS.filter(x => x.scope === 'china' && x.id !== 'xin')) expect(EPISODES.some(e => e.era === era.id), era.id).toBe(true);
    // the events written for the episodes are numbered in one
    for (const id of EVENT.keys()) if (id.startsWith('ep-')) expect(EPISODES.some(e => e.events.includes(id)), id).toBe(true);
  });

  it('have answerable checks', () => {
    for (const e of EPISODES) {
      expect(e.checks.length, e.id).toBeGreaterThanOrEqual(2);
      for (const c of e.checks) {
        expect(c.options.length, e.id).toBeGreaterThanOrEqual(3);
        expect(c.answer >= 0 && c.answer < c.options.length, `${e.id}: ${c.q.zh}`).toBe(true);
        expect(new Set(c.options.map(o => o.zh)).size, e.id).toBe(c.options.length);
      }
    }
    // the right answers fall evenly on A–D: no letter can be guessed
    const at = EPISODES.flatMap(e => e.checks.map(c => c.answer));
    for (let k = 0; k < 4; k++) expect(at.filter(a => a === k).length / at.length).toBeLessThan(0.3);
  });

  it('do not give the answer away by its length', () => {
    // the right answer is strictly the longest option (zh) no more often than chance would make it
    const checks = EPISODES.flatMap(e => e.checks);
    const longest = checks.filter(c => c.options.every((o, j) => j === c.answer || o.zh.length < c.options[c.answer].zh.length));
    expect(longest.length / checks.length).toBeLessThanOrEqual(0.4);
  });
});
