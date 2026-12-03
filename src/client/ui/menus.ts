import type { Layers } from '../scene/atlas.ts';
import { SURFACES, type Surface } from '../scene/terrain.ts';
import { ERAS } from '../../shared/data/eras.ts';
import { JOURNEYS, eraIdOfDyn, type Journey } from '../../shared/data/corpus.ts';
import { TRAILS, type Trail } from '../../shared/data/trails.ts';
import { THEMES, themeEpisodes } from '../../shared/data/episodes/index.ts';
import type { Episode } from '../../shared/data/types.ts';
import { tr } from '../../shared/data/i18n.ts';
import { kindName, lang, t, type Key } from '../lib/i18n.ts';
import { load, save } from '../lib/storage.ts';
import { ModalFocus, arrowGroup, h, icon, iconBtn } from './dom.ts';

/** A list or section number, two digits (01, 02, …). */
const num = (n: number) => h('i', { text: String(n).padStart(2, '0') });
const sec = (n: number, title: string) => h('h3', {}, num(n), h('span', { text: title }));
/** An era's short name (秦, 西汉, …), or '' if the id is unknown. */
const eraShort = (id: string) => { const e = ERAS.find(x => x.id === id); return e ? tr(e.short, lang) : ''; };

/** Settings popover, in numbered sections: 01 map style, 02 layers, 03 sound & display; help at the foot. */
export class SettingsMenu {
  readonly el: HTMLElement;
  onChange: (k: keyof Layers, on: boolean) => void = () => {};
  onSurface: (s: Surface) => void = () => {};
  onHelp: () => void = () => {};
  /** sound & display controls (music, fullscreen) */
  extra: HTMLElement | null = null;
  /** rendering quality (low = 省电: coarser terrain, DPR 1, no antialiasing); `auto` when picked for this device; applied by reloading */
  quality: { low: boolean; auto: boolean; pick: (low: boolean) => void } | null = null;
  constructor(private layers: Layers, public surface: Surface) {
    this.el = h('div', { class: 'pop menu settings', hidden: true, role: 'dialog', 'aria-label': t('settings') });
    this.render();
  }
  render(): void {
    this.el.setAttribute('aria-label', t('settings'));
    const sw = arrowGroup(h('div', { class: 'swatches', role: 'radiogroup', 'aria-label': t('mapStyle') }, ...SURFACES.map(s => h('button', {
      type: 'button', role: 'radio', class: `sw sw-${s}` + (s === this.surface ? ' on' : ''), 'aria-checked': String(s === this.surface), 'data-surface': s,
      onclick: () => { this.surface = s; this.onSurface(s); this.render(); },
    }, h('i'), h('span', { text: t(({ atlas: 'sAtlas', ink: 'sInk', paper: 'sPaper', plain: 'sPlain' } as const)[s]) })))));
    const layers = h('div', { class: 'switches' }, ...(Object.keys(this.layers) as (keyof Layers)[]).map(k => {
      const c = h('input', { type: 'checkbox', 'data-layer': k });
      c.checked = this.layers[k];
      c.addEventListener('change', () => this.onChange(k, c.checked));
      return h('label', { class: 'switch-card' }, h('span', { text: t(k as Key) }), c, h('i', { class: 'sw-track' }));
    }));
    const q = this.quality;
    const quality = q ? arrowGroup(h('div', { class: 'seg quality', role: 'radiogroup', 'aria-label': t('quality') }, ...([[false, 'qHigh'], [true, 'qLow']] as const).map(([low, k]) => h('button', {
      type: 'button', role: 'radio', class: low === q.low ? 'on' : '', 'aria-checked': String(low === q.low), 'data-low': String(low), text: t(k),
      onclick: () => { if (low !== q.low) q.pick(low); },
    })), false)) : null;
    this.el.replaceChildren(
      sec(1, t('mapStyle')), sw,
      sec(2, t('layers')), layers,
      ...(this.extra ? [sec(3, t('display')), this.extra, ...(quality ? [h('p', { class: 'q-label', text: t('quality') }), quality, h('p', { class: 'q-note', text: [t(q!.low ? 'qLowNote' : 'qHighNote'), q!.auto ? t('qAuto') : '', t('qReload')].filter(Boolean).join(lang === 'zh' ? '' : ' ') })] : [])] : []),
      h('footer', { class: 'menu-foot' }, h('button', { type: 'button', class: 'b-help2', onclick: () => this.onHelp() }, icon('help'), h('span', { text: t('helpTitle') }))));
  }
  toggle(on = this.el.hidden): void { this.el.hidden = !on; }
}

type HubTab = 'themes' | 'journeys' | 'trails';

/** Study hall popover, in tabs: 学习 (the course, the quiz), 人物行迹 (the journeys of historical figures), and 专题脉络 (cross-dynasty thematic trails). */
export class HubMenu {
  readonly el: HTMLElement;
  // Explore holds the free-roaming material; the course and the quiz live on the learning path (Practice & review)
  private tab: HubTab = load<HubTab>('hubTab', 'themes', v => v === 'themes' || v === 'journeys' || v === 'trails');
  // (a pick does not hide the popover itself: the owner closes it through the shell, which hands focus back to the
  // 专题 tab while it can still tell the popover held it)
  onPlay: (j: Journey) => void = () => {};
  onTrail: (trail: Trail) => void = () => {};
  onEpisode: (ep: Episode) => void = () => {};
  /** the theme opened in the themes tab */
  private theme: string | null = null;
  constructor() {
    this.el = h('div', { class: 'pop menu hub', hidden: true, role: 'dialog', 'aria-label': t('hub') });
    this.render();
  }
  render(): void {
    this.el.setAttribute('aria-label', t('hub'));
    const tabs = arrowGroup(h('div', { class: 'tabs hub-tabs', role: 'tablist', 'aria-label': t('hub') }, ...(['themes', 'journeys', 'trails'] as HubTab[]).map(k => h('button', {
      type: 'button', role: 'tab', class: k === this.tab ? 'on' : '', 'aria-selected': String(k === this.tab), 'data-tab': k, text: k === 'themes' ? t('epThemes') : t(k),
      onclick: () => { this.tab = k; save('hubTab', k); this.render(); },
    }))));
    const body = this.tab === 'themes' ? this.themes() : this.tab === 'journeys'
        ? h('div', { class: 'hub-list journeys' }, ...JOURNEYS.map((j, i) => h('button', {
          type: 'button', class: 'jn', 'data-journey': j.id, style: `--c:${j.color}`,
          onclick: () => this.onPlay(j),
        }, num(i + 1), h('b', { text: tr(j.title, lang) }), h('small', { text: this.era(j) + tr(j.span, lang).replace(/（.*）|\(.*\)/, '') }))))
        : h('div', { class: 'hub-list trails', 'data-testid': 'hub-trails' }, ...TRAILS.map((tl, i) => h('button', {
          type: 'button', class: 'jn tr-item', 'data-trail': tl.id, style: `--c:${tl.color}`,
          onclick: () => this.onTrail(tl),
        }, num(i + 1),
          h('div', { class: 'tr-item-body' },
            h('b', { text: tr(tl.title, lang) }),
            h('small', { text: tr(tl.subtitle, lang) })),
          h('em', { class: 'tr-cnt', text: t('trailStops', { n: tl.stops.length }) }))));
    this.el.replaceChildren(tabs, body);
  }
  /** 专题: the six threads, each opening to its episodes across the eras. */
  private themes(): HTMLElement {
    return h('div', { class: 'hub-list themes', 'data-testid': 'hub-themes' }, ...THEMES.map((th, i) => {
      const eps = themeEpisodes(th.id), open = this.theme === th.id;
      return h('div', { class: 'th-item' + (open ? ' open' : '') },
        h('button', {
          type: 'button', class: 'jn', 'data-theme': th.id, 'aria-expanded': String(open),
          onclick: () => { this.theme = open ? null : th.id; this.render(); },
        }, num(i + 1), h('b', { text: tr(th.name, lang) }), h('em', { class: 'tr-cnt', text: t('epThemeN', { n: eps.length }) })),
        open ? h('ol', { class: 'th-eps' }, ...eps.map(ep => h('li', {}, h('button', {
          type: 'button', class: 'th-ep', 'data-ep': ep.id,
          onclick: () => this.onEpisode(ep),
        }, h('small', { text: eraShort(ep.era) }), h('span', { text: tr(ep.title, lang) }))))) : null);
    }));
  }
  private era(j: Journey): string {
    const e = eraShort(eraIdOfDyn(j.dyn));
    return e ? e + ' · ' : '';
  }
  /** Shows the popover, re-rendered. */
  show(): void { this.render(); this.toggle(true); }
  toggle(on = this.el.hidden): void { this.el.hidden = !on; }
}

/** Help & about dialog. */
export class Help {
  readonly el: HTMLElement;
  constructor() {
    this.el = h('div', { class: 'modal', hidden: true, role: 'dialog', 'aria-modal': 'true', 'aria-label': t('helpTitle'), onclick: (e: Event) => { if (e.target === this.el) this.toggle(false); } });
    this.focus = new ModalFocus(this.el);
    this.render();
  }
  render(): void {
    this.el.setAttribute('aria-label', t('helpTitle'));
    this.el.replaceChildren(h('div', { class: 'modal-box help' },
      h('header', {}, h('h2', { text: t('helpTitle') }), iconBtn('close', t('close'), () => this.toggle(false))),
      h('ul', {}, ...(['helpControls', 'helpPick', 'helpTimeline', 'helpBooks', 'helpStory', 'helpClass', 'helpKeys', 'helpFx', 'helpOffline'] as Key[]).map(k => h('li', { text: t(k) }))),
      h('div', { class: 'legend' }, ...(['prehistory', 'politics', 'war', 'reform', 'culture', 'science', 'economy', 'diplomacy', 'revolution'] as const).map(k => h('span', { class: `lg k-${k}` }, h('i'), h('span', { text: kindName(k) })))),
      h('p', { class: 'small', text: t('disclaimer') }),
      h('p', { class: 'small', text: t('credits') }),
      h('p', { class: 'small', text: t('creditsJsm') }),
      h('p', { class: 'small', text: t('phase2') })));
  }
  readonly focus: ModalFocus;
  toggle(on = this.el.hidden): void {
    if (on === !this.el.hidden) return;
    this.el.hidden = !on;
    if (on) this.focus.opened(); else this.focus.closed();
  }
}
