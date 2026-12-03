import type { I18n, LonLat, StoryStep, Year } from '../types.ts';

/** Step builders and shared colours for authoring the scripted stories (stories/early.ts, middle.ts, modern.ts). */
export const cap = (zh: string, en: string, dur = 3.2, par = false): StoryStep => ({ do: 'caption', text: { zh, en }, dur, ...(par ? { par } : {}) });
export const fly = (lon: number, lat: number, dist = 26, tilt = 0.9, dur = 2.2): StoryStep => ({ do: 'fly', lon, lat, dist, tilt, dur });
export const year = (y: Year): StoryStep => ({ do: 'year', year: y });
export const lbl = (zh: string, en: string): I18n => ({ zh, en });
/** cinematic opening title; runs alongside the first camera move */
export const title = (zh: string, en: string, subZh?: string, subEn?: string): StoryStep =>
  ({ do: 'title', text: { zh, en }, ...(subZh ? { sub: { zh: subZh, en: subEn ?? subZh } } : {}), dur: 3.2, par: true });
export const banner = (lon: number, lat: number, zh: string, en: string, color?: string, sub?: I18n): StoryStep =>
  ({ do: 'banner', lon, lat, text: { zh, en }, ...(color ? { color } : {}), ...(sub ? { sub } : {}), dur: 4.5 });
/** the map of year `y` spreads out from lon/lat */
export const wipe = (y: Year, lon: number, lat: number, color?: string, dur = 3.5): StoryStep => ({ do: 'wipe', year: y, lon, lat, dur, ...(color ? { color } : {}) });
export const orbit = (deg = 40, dur = 5, par = false): StoryStep => ({ do: 'orbit', deg, dur, par });

export const QIN = '#1c2833';
export const RED = '#c0392b';
export const JP = '#566573';
export const PLA = '#c0392b';
export const XIANYANG: LonLat = [108.71, 34.33];
