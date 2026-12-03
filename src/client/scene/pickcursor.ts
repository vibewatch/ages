import { t } from '../lib/i18n.ts';

/** A point on the map's screen (CSS px from the canvas's top-left corner). */
interface Pt { x: number; y: number }
/** The part of the canvas the column leaves free. */
interface Box { w: number; h: number }

/** An arrow moves the pointer this far (px); with Shift, BIG times as far. */
const STEP = 12, BIG = 5;
/** The pointer keeps this far (px) inside the free part of the map. */
const EDGE = 10;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(Math.max(lo, hi), v));

/** The pointer's place after an arrow key (null for any other key), kept inside the free part of the map. */
export function stepCursor(at: Pt, key: string, big: boolean, box: Box): Pt | null {
  const d = STEP * (big ? BIG : 1);
  const dx = key === 'ArrowLeft' ? -d : key === 'ArrowRight' ? d : 0;
  const dy = key === 'ArrowUp' ? -d : key === 'ArrowDown' ? d : 0;
  if (!dx && !dy) return null;
  return { x: clamp(at.x + dx, EDGE, box.w - EDGE), y: clamp(at.y + dy, EDGE, box.h - EDGE) };
}

/** Where the pointer starts: the middle of the free part of the map. */
export const cursorHome = (box: Box): Pt => ({ x: Math.round(box.w / 2), y: Math.round(box.h / 2) });

/**
 * The keyboard's way to answer a "click the map" question: a crosshair over the map that arrows move (Shift: further),
 * + / − zoom and Enter or Space drops the answer under. It is there only while the map takes a pick, and shows only
 * while it has focus, so a mouse never meets it.
 */
export class PickCursor {
  readonly el: HTMLButtonElement;
  private at: Pt = { x: 0, y: 0 };
  /** what had focus before it (Tab returns there) */
  private opener: HTMLElement | null = null;

  /** the free part of the map, in CSS px from the canvas's corner */
  private box: () => Box;
  /** the map's point under a canvas position was picked */
  private pick: (x: number, y: number) => void;
  /** dollies the camera in (k < 1) or out */
  private zoom: (k: number) => void;

  constructor(box: () => Box, pick: (x: number, y: number) => void, zoom: (k: number) => void) {
    this.box = box;
    this.pick = pick;
    this.zoom = zoom;
    this.el = document.createElement('button');
    this.el.type = 'button';
    this.el.className = 'pick-cursor';
    this.el.hidden = true;
    this.relabel();
    this.el.addEventListener('keydown', e => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      // Tab goes back to the control that brought focus here (the crosshair sits in the stage, first in the page's order)
      if (e.key === 'Tab' && this.opener?.isConnected && this.opener.getClientRects().length) {
        e.preventDefault();
        this.opener.focus({ preventScroll: true });
        return;
      }
      const to = stepCursor(this.at, e.key, e.shiftKey, this.box());
      if (to) this.place(to);
      else if (e.key === '+' || e.key === '=') this.zoom(0.8);
      else if (e.key === '-' || e.key === '_') this.zoom(1.25);
      else return;
      // the page's own arrow keys (they step the lesson or the year) stay out of it
      e.preventDefault();
      e.stopPropagation();
    });
    // Enter or Space (or a screen reader's activation) clicks it, as any button; a real pointer never reaches it
    this.el.addEventListener('click', () => this.pick(this.at.x, this.at.y));
  }

  /** Shown (and back in the middle of the map) while the map takes a pick; hidden otherwise. */
  set on(on: boolean) {
    if (on === !this.el.hidden) return;
    this.el.hidden = !on;
    if (on) this.place(cursorHome(this.box()));
  }

  focus(): void {
    if (this.el.hidden) return;
    const at = document.activeElement;
    this.opener = at instanceof HTMLElement && at !== document.body && at !== this.el ? at : null;
    this.place(cursorHome(this.box()));
    this.el.focus({ preventScroll: true });
  }

  relabel(): void {
    this.el.setAttribute('aria-label', t('pickCursor'));
    this.el.title = t('pickCursor');
  }

  private place(p: Pt): void {
    this.at = p;
    this.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
  }
}
