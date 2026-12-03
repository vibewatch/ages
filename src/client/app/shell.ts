import { lang, t } from '../lib/i18n.ts';
import { save } from '../lib/storage.ts';
import type { Atlas } from '../scene/atlas.ts';
import type { Annals } from '../ui/annals.ts';
import type { Caption } from '../ui/caption.ts';
import { h, iconBtn, langBtn, relabelLang } from '../ui/dom.ts';
import type { HubMenu, SettingsMenu } from '../ui/menus.ts';
import type { Music } from '../ui/music.ts';
import { Panel } from '../ui/panel.ts';
import type { Period } from '../ui/period.ts';
import type { SearchBox } from '../ui/searchbox.ts';
import type { TrailBar } from '../ui/trail.ts';

type Popover = 'details' | 'hub' | 'settings';

/** A pointer moving less than this (px) on the sheet's grip is a tap, not a swipe. */
const TAP_SLOP = 8;
/** On phones the camera keeps its subject above at most this share of the screen's height, however tall the sheet. */
const MAX_BOTTOM_INSET = 0.7;

interface ShellParts {
  atlas: Atlas;
  timeline: Annals;
  period: Period;
  hub: HubMenu;
  settings: SettingsMenu;
  search: SearchBox;
  trail: TrailBar;
  caption: Caption;
  music: Music;
  /** the column's views, bottom to top: the learning path first (the stack's root) */
  views: { el: HTMLElement; close: () => void }[];
  /** dialogs appended to the root (course picker, help) */
  dialogs: HTMLElement[];
  lowfx: boolean;
  /** the quality was chosen automatically for this device */
  qualityAuto: boolean;
}

interface ShellActions {
  /** the 课本 tab: show the learning path on top, or close it */
  learn: () => void;
  /** the 编年 tab: back to the chronicle (closes the card, the path and any page) */
  annals: () => void;
  /** the column's top view changed */
  panelChanged: () => void;
}

/**
 * The screen (docs/design/annals.md): the map and one column. The column is, top to bottom, the head (brand, search,
 * settings, 中/EN), the "now" (era, year, reign, realm area, play), the tabs (编年 · 课本 · 专题 · 本期) and the body: the
 * annals stream with its dynasty ruler, under the pages (本期, 专题, settings) and the stack of views (path ▸ lesson ▸ quiz
 * ▸ card). On phones the column is a bottom sheet (peek / half / full). On the map itself: the line key and, while they
 * run, the story caption and the trail bar.
 */
export class Shell {
  readonly panel: Panel;
  readonly tools: HTMLElement;
  readonly col: HTMLElement;
  private pops: HTMLElement[];
  private brand: HTMLElement;

  constructor(private root: HTMLElement, private p: ShellParts, actions: ShellActions) {
    const { timeline, period, hub, settings, search, trail, caption, music } = p;
    const tab = (cls: string, icon: Parameters<typeof iconBtn>[0], key: Parameters<typeof t>[0], fn: () => void) => {
      const b = iconBtn(icon, t(key), fn, `${cls} lbl tab`);
      b.append(h('span', { class: 'lbl-t' }));
      return b;
    };
    const annalsBtn = tab('b-annals', 'list', 'annalsBtn', () => actions.annals());
    const pathBtn = tab('b-path', 'book', 'pathTitle', () => actions.learn());
    const hubBtn = tab('b-hub', 'journey', 'hub', () => this.pop(hub.el.hidden ? 'hub' : null));
    // the period's own button (period.ts) is the 本期 tab
    period.btn.classList.add('lbl', 'tab');
    if (!period.btn.querySelector('.lbl-t')) period.btn.append(h('span', { class: 'lbl-t' }));
    const setBtn = iconBtn('sliders', t('settings'), () => this.pop(settings.el.hidden ? 'settings' : null), 'b-settings');
    const langSw = langBtn('b-lang');
    const fullBtn = iconBtn('full', t('fullscreen'), () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => {}); }, 'b-full');
    fullBtn.hidden = !document.fullscreenEnabled;
    document.addEventListener('fullscreenchange', () => fullBtn.classList.toggle('on', !!document.fullscreenElement));
    settings.extra = h('div', { class: 'set-extra' }, music.el, fullBtn);
    settings.quality = {
      low: p.lowfx,
      auto: p.qualityAuto,
      pick: low => {
        save('quality', low ? 'low' : 'high');
        const u = new URL(location.href);
        u.searchParams.delete('lowfx');
        location.replace(u.href);
      },
    };
    settings.render();

    this.brand = h('div', { class: 'brand', role: 'heading', 'aria-level': 1 }, h('span', { class: 'logo', 'aria-hidden': 'true' }), h('b', { text: 'Ages' }), h('span', { class: 'brand-k' }));
    this.tools = h('div', { class: 'tools' }, search.el, setBtn, langSw);
    this.pops = [period.view, hub.el, settings.el];
    for (const x of this.pops) x.classList.add('page');
    this.panel = new Panel(p.views);
    const grip = h('button', { type: 'button', class: 'col-grip', 'aria-label': t('sheetSize'), title: t('sheetSize') });
    this.col = h('aside', { class: 'app-col', 'data-sheet': 'half' },
      grip,
      h('header', { class: 'col-head' }, this.brand, this.tools),
      h('div', { class: 'col-now' }, timeline.head, period.stats),
      h('nav', { class: 'col-tabs' }, annalsBtn, pathBtn, hubBtn, period.btn),
      h('div', { class: 'col-body' }, timeline.el, this.panel.el, ...this.pops));
    this.bindSheet(grip);

    // (the phase line is folded into the "now"; kept in the DOM for the period's own wiring)
    period.line.hidden = true;
    const hud = h('div', { class: 'hud' }, h('div', { class: 'hud-bot' },
      h('div', { class: 'hud-bl' }, period.key), h('div', { class: 'hud-bc' }, trail.el, caption.el)));

    this.panel.onChange = () => {
      this.paintTabs();
      this.root.classList.toggle('dock-on', this.panel.open);
      this.updateInset();
      actions.panelChanged();
    };
    // keyboard order: the column (its header holds search and the menus) first, then the map: the HUD and the map's
    // labels, which the atlas made inside the stage (first in the page) and paint the same here (positioned, no z-index)
    this.root.append(this.col, hud, p.atlas.labels.root, ...p.dialogs);
    this.relabel();
    this.paintTabs();

    let insetQ = 0;
    const inset = () => { insetQ ||= requestAnimationFrame(() => { insetQ = 0; this.updateInset(); }); };
    new MutationObserver(inset).observe(this.root, { attributes: true, attributeFilter: ['class'] });
    const ro = new ResizeObserver(inset);
    // (the story caption too: on a small screen its band is part of what covers the map)
    for (const el of [this.root, this.col, caption.el]) ro.observe(el);
  }

  /** Whether a page (本期, 专题, settings) is open over the stream. */
  get popOpen(): boolean { return this.pops.some(x => !x.hidden); }

  /** Each page's element; its tab is `.b-<page>`. */
  private page(which: Popover): HTMLElement {
    const { hub, settings, period } = this.p;
    return which === 'hub' ? hub.el : which === 'settings' ? settings.el : period.view;
  }

  /** The page open over the stream, if any (pop() keeps them mutually exclusive). */
  private openPage(): Popover | null {
    return (['details', 'hub', 'settings'] as const).find(k => !this.page(k).hidden) ?? null;
  }

  /** Opens one page over the stream (or none): 本期, 专题 and settings are mutually exclusive. */
  pop(which: Popover | null): void {
    const { hub, settings, period } = this.p;
    const was = this.openPage();
    const inside = was && this.page(was).contains(document.activeElement);
    period.view.hidden = which !== 'details';
    period.pressed(which === 'details');
    if (which === 'hub') hub.show(); else hub.toggle(false);
    settings.toggle(which === 'settings');
    for (const [sel, k] of [['.b-hub', 'hub'], ['.b-settings', 'settings']] as const) {
      const b = this.root.querySelector(sel);
      b?.setAttribute('aria-expanded', String(which === k));
    }
    if (which === 'hub' || which === 'settings') {
      const menu = this.page(which);
      if (!menu.contains(document.activeElement)) [...menu.querySelectorAll<HTMLElement>('button, input')].find(x => x.tabIndex >= 0)?.focus({ preventScroll: true });
    } else if (inside && which === null) this.root.querySelector<HTMLElement>(`.b-${was}`)?.focus({ preventScroll: true });
    // a page needs room: a peeking phone sheet opens
    if (which && this.col.dataset.sheet === 'peek') this.col.dataset.sheet = 'half';
    this.paintTabs();
  }

  /** The tab of what is in front: a page, the learning path, or the annals (nothing over the stream). */
  private paintTabs(): void {
    this.p.timeline.covered = this.popOpen || this.panel.open;
    const open = this.openPage();
    const front = open ? `b-${open}`
      : this.panel.top === this.p.views[0].el ? 'b-path' : this.panel.top?.classList.contains('episode') ? 'b-annals' : this.panel.open ? '' : 'b-annals';
    for (const b of this.root.querySelectorAll<HTMLElement>('.col-tabs .tab, .b-settings')) {
      const on = b.classList.contains(front);
      b.classList.toggle('on', on);
      if (b.classList.contains('tab')) b.setAttribute('aria-current', on ? 'true' : 'false');
    }
  }

  /** Phone: the column is a bottom sheet (peek / half / full) on its grip; a tap steps up, a swipe moves a step. */
  private bindSheet(grip: HTMLElement): void {
    const order = ['peek', 'half', 'full'] as const;
    let y0 = 0;
    const step = (d: number) => {
      const i = order.indexOf(this.col.dataset.sheet as typeof order[number]);
      this.col.dataset.sheet = order[Math.max(0, Math.min(order.length - 1, (i < 0 ? 1 : i) + d))];
    };
    grip.addEventListener('pointerdown', e => { y0 = e.clientY; grip.setPointerCapture(e.pointerId); });
    grip.addEventListener('pointerup', e => {
      const dy = e.clientY - y0;
      if (Math.abs(dy) < TAP_SLOP) step(this.col.dataset.sheet === 'full' ? -1 : 1); else step(dy < 0 ? 1 : -1);
    });
    grip.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp') { step(1); e.preventDefault(); }
      if (e.key === 'ArrowDown') { step(-1); e.preventDefault(); }
    });
  }

  /** Tells the camera how much of the screen the column covers (right on desktop, the bottom sheet on phones), so the
   * subject stays in the free part of the map; the map's own overlays sit in that part too. */
  updateInset(): void {
    if (!this.panel) return;
    const { atlas } = this.p;
    const r = this.col.getBoundingClientRect(), box = this.root.getBoundingClientRect();
    const phone = matchMedia('(max-width: 720px)').matches;
    // (a hidden column, as while presenting, has an empty box at 0,0: it covers nothing, not the whole screen)
    const shown = r.width > 0 && r.height > 0;
    const right = phone || !shown ? 0 : Math.max(0, box.right - r.left);
    const bottom = phone && shown ? Math.max(0, box.bottom - r.top) : 0;
    this.root.style.setProperty('--col-r', `${Math.round(right)}px`);
    this.root.style.setProperty('--col-b', `${Math.round(bottom)}px`);
    const story = this.root.classList.contains('story-on');
    if (!story) this.capHold.px = 0;
    // a phone, upright or sideways (a short screen): while a story or journey plays its caption band covers the bottom
    // of what little map shows, so the camera centres the followed ship or traveller and each shot above the band.
    // A desktop keeps its framing (the band there is a small share of the map).
    const cover = story && (phone || matchMedia('(max-height: 560px)').matches) ? this.captionCover(box) : 0;
    if (story && !phone) return atlas.view.setInset(0, right, cover);
    atlas.view.setInset(0, right, Math.min(box.height * MAX_BOTTOM_INSET, Math.max(bottom, cover)));
  }

  /** How much of the screen's foot the story caption covers (px from the foot to the band's top, the sheet and gap
   * under it included). The band's height is held at the tallest it has stood this story, so a shorter caption after a
   * longer one does not set the camera bobbing with each line; the sheet under it is measured live. */
  private capHold = { w: 0, h: 0, px: 0 };
  private captionCover(box: DOMRect): number {
    const el = this.p.caption.el, c = el.getBoundingClientRect();
    // (the screen turned: measure afresh)
    if (this.capHold.w !== box.width || this.capHold.h !== box.height) this.capHold = { w: box.width, h: box.height, px: 0 };
    if (el.hidden || c.height <= 0) return 0;
    this.capHold.px = Math.max(this.capHold.px, c.height);
    return Math.max(0, box.bottom - c.bottom) + this.capHold.px;
  }

  relabel(): void {
    this.brand.querySelector('.brand-k')!.textContent = lang === 'zh' ? '长河' : 'Changhe';
    this.brand.title = `Ages · ${t('brandSub')}`;
    const set = (cls: string, k: Parameters<typeof t>[0]) => { const el = this.root.querySelector<HTMLElement>(cls); if (el) { el.title = t(k); el.setAttribute('aria-label', t(k)); } };
    set('.b-hub', 'hub'); set('.b-path', 'pathTitle'); set('.b-settings', 'settings'); set('.b-annals', 'annalsBtn');
    const word = (cls: string, k: Parameters<typeof t>[0]) => { const el = this.root.querySelector<HTMLElement>(`${cls} .lbl-t`); if (el) el.textContent = t(k); };
    word('.b-annals', 'annalsBtn'); word('.b-path', 'textbookBtn'); word('.b-details', 'periodBtn'); word('.b-hub', 'themesBtn');
    set('.b-full', 'fullscreen');
    // the column's switch and a phone's copy in a lesson, episode or quiz head
    relabelLang(this.root);
    document.title = lang === 'zh' ? '长河 · 3D 中国历史地图' : 'Ages · 3D Atlas of Chinese History';
  }
}
