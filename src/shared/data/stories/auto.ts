import { formatYear } from '../../lib/timeline.ts';
import type { Formation, I18n, LonLat, StoryStep, Troops, Year } from '../types.ts';

const hue = (id: string, salt = 0): number => { let h = salt; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const SIDES = ['#8e2b20', '#2e5e8b', '#5b2c6f', '#1e8449', '#b7950b', '#7f8c8d', '#a04000', '#117a65'];

/**
 * Default animation, shaped by the kind of event: wars get two armies and a pitched battle, political turns a seat of
 * power and a banner, culture and science a model the camera circles. Used by all events without a script.
 */
export function autoStory(e: {
  id?: string; year: Year; end?: Year; lon: number; lat: number; weight: number; kind?: string; model?: { kind: string };
  title: I18n; summary: I18n;
}): StoryStep[] {
  const close = e.weight === 1 ? 12 : 15;
  const id = e.id ?? `${e.year}${e.title.zh}`;
  const when = { zh: formatYear(e.year, 'zh') + (e.end && e.end !== e.year ? `—${formatYear(e.end, 'zh')}` : ''),
    en: formatYear(e.year, 'en') + (e.end && e.end !== e.year ? `–${formatYear(e.end, 'en')}` : '') };
  const steps: StoryStep[] = [
    { do: 'year', year: e.year },
    { do: 'title', text: e.title, sub: when, dur: 2.6, par: true },
  ];
  const model = e.model ? [{ do: 'spawn', lon: e.lon, lat: e.lat, model: e.model, label: e.title } as StoryStep] : [];
  const say: StoryStep = { do: 'caption', text: e.summary, dur: 5 };
  switch (e.kind) {
    case 'war': {
      const h = hue(id), a = SIDES[h % SIDES.length], b = SIDES[(h >> 3) % SIDES.length] === a ? '#566573' : SIDES[(h >> 3) % SIDES.length];
      const ang = (h >> 6) % 360, r = (ang * Math.PI) / 180, d = 1.1;
      // A marches in from its side; the battle then plays out where the event happened
      const from: LonLat = [e.lon - Math.cos(r) * d, e.lat + Math.sin(r) * d];
      const unit: Troops = h % 3 === 0 ? 'horse' : 'mixed', foe: Troops = (['foot', 'mixed', 'archer', 'foot'] as const)[(h >> 9) % 4];
      const forms: [Formation, Formation] = [(['line', 'wedge', 'wings'] as const)[(h >> 11) % 3], (['line', 'square', 'circle', 'line'] as const)[(h >> 13) % 4]];
      steps.push(
        { do: 'fly', lon: e.lon, lat: e.lat - 0.2, dist: 20, tilt: 0.88, dur: 2 },
        { do: 'army', from, to: [e.lon - Math.cos(r) * 0.25, e.lat + Math.sin(r) * 0.25], color: a, dur: 3, count: 26, unit },
        { do: 'clash', lon: e.lon, lat: e.lat, a, b, winner: 'a', angle: ang, dur: 5.5, count: 22, units: [unit, foe], formations: forms, ...(/[攻破陷围克]/.test(e.title.zh) ? { siege: true } : {}) },
        { do: 'banner', lon: e.lon, lat: e.lat, text: e.title, color: a, dur: 5 },
        ...model, say,
      );
      break;
    }
    case 'revolution': {
      const h = hue(id), ang = (h >> 5) % 360, r = (ang * Math.PI) / 180;
      const from: LonLat = [e.lon - Math.cos(r) * 0.85, e.lat + Math.sin(r) * 0.85];
      steps.push(
        { do: 'fly', lon: e.lon, lat: e.lat - 0.2, dist: close, tilt: 0.9, dur: 2 },
        { do: 'army', from, to: [e.lon, e.lat], color: '#c0392b', dur: 2.6, count: 22, unit: 'foot' },
        ...model,
        { do: 'fx', lon: e.lon, lat: e.lat, fx: 'flag', color: '#c0392b' },
        { do: 'banner', lon: e.lon, lat: e.lat, text: e.title, sub: when, color: '#c0392b', dur: 5 },
        { do: 'orbit', deg: 35, dur: 5, par: true }, say,
      );
      break;
    }
    case 'politics': case 'reform': case 'diplomacy':
      steps.push(
        { do: 'fly', lon: e.lon, lat: e.lat - 0.2, dist: close, tilt: 0.9, dur: 2 },
        ...(model.length ? model : [{ do: 'spawn', lon: e.lon, lat: e.lat, model: { kind: e.kind === 'diplomacy' ? 'scroll' : 'palace' } } as StoryStep]),
        { do: 'fx', lon: e.lon, lat: e.lat, fx: 'glow', dur: 2.4, par: true },
        { do: 'banner', lon: e.lon, lat: e.lat, text: e.title, sub: when, color: e.kind === 'diplomacy' ? '#1f5f8b' : e.kind === 'reform' ? '#1e8449' : '#7b241c', dur: 5 },
        { do: 'orbit', deg: 35, dur: 5, par: true }, say,
      );
      break;
    default:
      steps.push(
        { do: 'fly', lon: e.lon, lat: e.lat - 0.2, dist: close, tilt: 0.9, dur: 2 }, ...model,
        { do: 'fx', lon: e.lon, lat: e.lat, fx: 'glow', dur: 2.4, par: true },
        { do: 'banner', lon: e.lon, lat: e.lat, text: e.title, sub: when, color: '#b9770e', dur: 4.5, par: true },
        { do: 'orbit', deg: model.length ? 50 : 25, dur: 6, par: true }, say,
      );
  }
  return steps;
}
