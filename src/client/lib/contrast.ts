/**
 * Text in a theme colour (a dynasty's era colour, say) that still reads: WCAG 2 contrast, and the colour darkened (on
 * a light panel) or lightened (on the dark one) just enough to reach AA. Swatches and fills keep the colour itself.
 */

/** The light panels (paper and plain) and the dark one (ink), as they sit over the map. */
export const PANEL_LIGHT = ['#fcfaf5', '#f8fafc'] as const;
export const PANEL_DARK = '#16171a';
/** WCAG AA for body-size text */
export const AA = 4.5;

const rgb = (hex: string): [number, number, number] => {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map(c => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (c: readonly number[]) => '#' + c.map(v => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');

/** WCAG relative luminance */
export function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map(v => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of two colours (1 … 21) */
export function contrast(a: string, b: string): number {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/**
 * The colour, mixed towards black (on light backgrounds) or white (on a dark one) in small steps until it reaches
 * `min` contrast against every background; unchanged when it already does.
 */
export function readableOn(color: string, bgs: readonly string[], min = AA): string {
  const dark = bgs.every(b => luminance(b) < 0.18);
  const to = dark ? 255 : 0, c = rgb(color);
  for (let k = 0; k <= 1.0001; k += 0.02) {
    const hex = toHex(c.map(v => v + (to - v) * k));
    if (bgs.every(b => contrast(hex, b) >= min)) return hex;
  }
  return dark ? '#ffffff' : '#000000';
}

/** Inline custom properties for text in a colour: `--c-tx` on the light panels, `--c-tx-d` on the dark one. */
export function inkVars(color: string): string {
  return `--c-tx:${readableOn(color, PANEL_LIGHT)};--c-tx-d:${readableOn(color, [PANEL_DARK])}`;
}
