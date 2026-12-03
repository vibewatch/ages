import { t } from '../lib/i18n.ts';
import { h, iconBtn, setIcon } from './dom.ts';

/** Story caption bar: subtitle text, step progress and playback controls. */
export class Caption {
  readonly el: HTMLElement;
  private text: HTMLElement;
  private bar: HTMLElement;
  /** what a screen reader hears: the caption with the titles and banners shown before it (the map's own text) */
  private live: HTMLElement;
  /** the story's map in words (stops, marked routes, battles), read when focus enters the controls */
  private outlineEl: HTMLElement;
  /** the captions so far, so a listener can go back over an earlier one (not shown) */
  private log: HTMLOListElement;
  readonly pauseBtn: HTMLButtonElement;
  private speedBtn: HTMLButtonElement;
  private voiceBtn: HTMLButtonElement;
  private skipBtn: HTMLButtonElement;
  private stopBtn: HTMLButtonElement;
  private paused = false;
  onPause: () => void = () => {};
  onSkip: () => void = () => {};
  onStop: () => void = () => {};
  onSpeed: (v: number) => void = () => {};
  onVoice: (on: boolean) => void = () => {};
  private speeds = [1, 1.5, 2, 0.75];
  private si = 0;
  voice = false;

  constructor(canSpeak: boolean) {
    // the visible subtitle is not itself live: `live` announces it once, with the map text shown before it
    this.text = h('p', { class: 'cap-t', 'aria-hidden': 'true' });
    this.live = h('p', { class: 'sr-only', 'aria-live': 'polite' });
    this.outlineEl = h('p', { class: 'sr-only', id: 'cap-outline' });
    this.log = h('ol', { class: 'sr-only', 'aria-label': t('capLog') }) as HTMLOListElement;
    this.bar = h('i', { class: 'cap-bar' });
    this.pauseBtn = iconBtn('pause', t('pause'), () => this.onPause());
    this.speedBtn = h('button', { type: 'button', class: 'ib sp', title: t('speed'), text: '1×', onclick: () => { this.si = (this.si + 1) % this.speeds.length; this.speedBtn.textContent = this.speeds[this.si] + '×'; this.relabel(); this.onSpeed(this.speeds[this.si]); } });
    this.voiceBtn = iconBtn('mute', t('narrate'), () => { this.voice = !this.voice; setIcon(this.voiceBtn, this.voice ? 'sound' : 'mute'); this.voiceBtn.classList.toggle('on', this.voice); this.voiceBtn.setAttribute('aria-pressed', String(this.voice)); this.onVoice(this.voice); });
    this.voiceBtn.setAttribute('aria-pressed', 'false');
    this.el = h('div', { class: 'caption', hidden: true, role: 'group', 'aria-label': t('storyCtl'), 'aria-describedby': 'cap-outline' },
      this.outlineEl, this.live, this.text, this.log,
      h('div', { class: 'cap-ctl' }, this.pauseBtn, this.skipBtn = iconBtn('next', t('skip'), () => this.onSkip()), this.speedBtn, canSpeak ? this.voiceBtn : null, this.stopBtn = iconBtn('stop', t('stop'), () => this.onStop())),
      this.bar);
  }

  show(on: boolean): void {
    this.el.hidden = !on;
    if (!on) { clearTimeout(this.reread); this.text.textContent = ''; this.live.textContent = ''; this.log.replaceChildren(); this.outlineEl.textContent = ''; }
  }

  /** The story's map in words (see storyOutline). */
  outline(text: string): void { this.outlineEl.textContent = text; this.log.replaceChildren(); }

  say(text: string, i: number, n: number, spoken = text): void {
    this.text.textContent = text;
    // one message per caption (replacing the last, never stacking); a re-read still pending (←) gives way to it
    clearTimeout(this.reread);
    this.live.textContent = spoken;
    this.log.append(h('li', { text }));
    this.back = 0;
    this.text.classList.remove('in');
    void this.text.offsetWidth;
    this.text.classList.add('in');
    this.bar.style.setProperty('--p', String(n ? (i + 1) / n : 0));
  }

  /** How far back ← has gone through the captions (0: the current one); a new caption starts again from it. */
  private back = 0;
  private reread = 0;
  /**
   * Arrow keys on the story controls: → goes on to the next caption (as Skip); ← reads the caption before the one last
   * read out (again and again, back to the first) to a screen reader, without moving the story.
   */
  keys(e: KeyboardEvent): boolean {
    if (this.el.hidden || e.altKey || e.metaKey || e.ctrlKey || !this.el.contains(e.target as Node)) return false;
    if (e.key === 'ArrowRight') { this.onSkip(); return true; }
    if (e.key === 'ArrowLeft') {
      const items = this.log.children;
      if (!items.length) return true;
      this.back = Math.min(this.back + 1, items.length - 1);
      const text = items[items.length - 1 - this.back].textContent ?? '';
      // (cleared first, so a sentence asked for twice is read again)
      this.live.textContent = '';
      clearTimeout(this.reread);
      this.reread = window.setTimeout(() => { this.live.textContent = text; }, 60);
      return true;
    }
    return false;
  }

  state(s: 'playing' | 'paused' | 'idle'): void {
    this.paused = s === 'paused';
    setIcon(this.pauseBtn, this.paused ? 'play' : 'pause');
    this.el.classList.toggle('paused', this.paused);
    this.relabel();
  }

  /** Button names in the current language (and Pause / Play by state). */
  relabel(): void {
    const label = (b: HTMLElement, s: string) => { b.title = s; b.setAttribute('aria-label', s); };
    label(this.pauseBtn, t(this.paused ? 'resume' : 'pause'));
    label(this.skipBtn, t('skip'));
    this.speedBtn.title = t('speed');
    this.speedBtn.setAttribute('aria-label', `${t('speed')} ${this.speeds[this.si]}×`);
    label(this.voiceBtn, t('narrate'));
    label(this.stopBtn, t('stop'));
    this.skipBtn.setAttribute('aria-keyshortcuts', 'ArrowRight');
    this.el.setAttribute('aria-label', t('storyCtl'));
    this.log.setAttribute('aria-label', t('capLog'));
  }
}
