import type { Lang, Wiki } from '../../shared/data/types.ts';
import { lang, t } from '../lib/i18n.ts';
import { fetchArticle, wikiLink, type WikiArticle } from '../lib/wikipedia.ts';
import { h, icon, iconBtn } from './dom.ts';

/**
 * Background reading: the Wikipedia article for the card's subject, in Chinese or English (switchable independently of
 * the UI language, so students can compare). It unfolds beside the card, widening the side panel, and folds back into
 * it. Shows the lead, then every section as plain headings and paragraphs.
 */
export class Reader {
  readonly el: HTMLElement;
  private body: HTMLElement;
  private titleEl: HTMLElement;
  private seg: HTMLElement;
  private wiki: Wiki | null = null;
  private lang: Lang = 'zh';
  private req = 0;
  /** Called when the reader unfolds or folds back. */
  onToggle: (open: boolean) => void = () => {};

  constructor() {
    this.titleEl = h('div', { class: 'rd-title' });
    this.seg = h('div', { class: 'seg', role: 'group' });
    this.body = h('div', { class: 'rd-body' });
    this.el = h('section', { class: 'reader', hidden: true, role: 'region', 'aria-label': t('readTitle') },
      h('header', {}, h('b', { class: 'w', text: 'W' }), this.titleEl, this.seg, iconBtn('chevL', t('fold'), () => this.close(), 'rd-fold')),
      this.body);
  }

  get open(): boolean { return !this.el.hidden; }
  /** The article being read, if any. */
  get current(): Wiki | null { return this.open ? this.wiki : null; }
  /** The reading language, which may differ from the UI's. */
  get readLang(): Lang { return this.lang; }

  show(wiki: Wiki, title: string, l: Lang = lang): void {
    const same = this.open && this.wiki?.zh === wiki.zh && this.wiki?.en === wiki.en && this.lang === l;
    this.wiki = wiki;
    this.lang = l;
    this.titleEl.textContent = title;
    if (same) return;
    const was = this.open;
    this.el.hidden = false;
    this.load();
    if (!was) this.onToggle(true);
  }

  close(): void {
    if (this.el.hidden) return;
    this.el.hidden = true;
    this.req++;
    this.onToggle(false);
  }

  relabel(): void {
    const b = this.el.querySelector<HTMLElement>('.rd-fold');
    if (b) { b.title = t('fold'); b.setAttribute('aria-label', t('fold')); }
    this.el.setAttribute('aria-label', t('readTitle'));
    // the article's chrome (reading time, "open in Wikipedia", error/retry) is in the UI language: rebuild it from the
    // cached fetch, keeping the reading position
    if (this.open && this.wiki) {
      const top = this.body.scrollTop, req = this.req;
      // only if no newer article (or language) was asked for meanwhile
      void this.load().then(() => { if (this.req === req + 1) this.body.scrollTop = top; });
    }
  }

  private renderSeg(): void {
    this.seg.replaceChildren(...(['zh', 'en'] as Lang[]).map(l => h('button', {
      type: 'button', class: l === this.lang ? 'on' : '', 'aria-pressed': String(l === this.lang), text: l === 'zh' ? '中文' : 'English',
      onclick: () => { if (this.lang !== l) { this.lang = l; this.load(); } },
    })));
  }

  /** The button pressed is about to be replaced: focus waits on the article body instead of falling to the page. */
  private keepFocus(): void {
    this.body.tabIndex = -1;
    this.body.focus({ preventScroll: true });
  }

  private async load(): Promise<void> {
    const my = ++this.req;
    const wiki = this.wiki!;
    this.renderSeg();
    this.body.replaceChildren(h('div', { class: 'skel', 'aria-label': t('loading') }, h('i'), h('i'), h('i'), h('i', { class: 's' })));
    try {
      const a = await fetchArticle(wiki, this.lang);
      if (my !== this.req) return;
      if (!a) {
        // the next step: the article in the other language, when there is one to try
        const other: Lang = this.lang === 'zh' ? 'en' : 'zh';
        this.body.replaceChildren(h('p', { class: 'rd-msg', text: t('missing') }),
          ...(wiki[other] ? [h('button', { type: 'button', class: 'btn', 'data-act': 'read-other', text: t('readIn', { l: t(other === 'zh' ? 'readInZh' : 'readInEn') }), onclick: () => { this.lang = other; this.keepFocus(); void this.load(); } })] : []),
          this.link(wikiLink(wiki, this.lang)));
        return;
      }
      this.render(a);
    } catch {
      if (my !== this.req) return;
      this.body.replaceChildren(
        h('p', { class: 'rd-msg', text: t('offline') }),
        h('button', { type: 'button', class: 'btn', onclick: () => { this.keepFocus(); void this.load(); }, text: t('retry') }),
        this.link(wikiLink(wiki, this.lang)));
    }
  }

  private link(href: string): HTMLElement {
    return h('a', { class: 'btn ghost', href, target: '_blank', rel: 'noopener noreferrer' }, h('span', { text: t('openWiki') }), icon('ext'));
  }

  private render(a: WikiArticle): void {
    const L = a.lang === 'zh' ? 'zh-CN' : 'en';
    const lead = a.lead.slice(0, 4);
    const restLead = a.lead.slice(4);
    const secs = a.sections.filter(s => s.level === 2 || s.paras.length);
    this.titleEl.textContent = a.title;
    const body = h('article', { lang: L },
      // a picture that cannot load (Wikimedia blocked or offline) goes rather than show a broken-image box
      a.image ? h('figure', {}, h('img', { src: a.image.src, alt: a.title, loading: 'lazy', width: a.image.width, height: a.image.height, onerror: (e: Event) => (e.target as HTMLElement).closest('figure')?.remove() })) : null,
      h('h2', { text: a.title }),
      h('div', { class: 'rd-meta' }, a.description ? h('span', { text: a.description }) : null, h('span', { text: `${a.minutes} ${t('minutes')}` })),
      ...lead.map(p => h('p', { text: p })),
      ...restLead.map(p => h('p', { text: p })),
    );
    for (const s of secs) body.append(h('section', { class: `rd-sec lv${s.level}` }, h(s.level <= 2 ? 'h3' : 'h4', { text: s.title }), ...s.paras.map(p => h('p', { text: p }))));
    body.append(
      h('div', { class: 'rd-foot' }, this.link(a.url)),
      h('p', { class: 'rd-note', text: t('wikiNote') }),
      h('p', { class: 'rd-lic' }, h('span', { text: t('license') + ' ' }), h('a', { href: a.url, target: '_blank', rel: 'noopener noreferrer', text: a.title })),
    );
    this.body.replaceChildren(body);
    this.body.scrollTop = 0;
  }
}
