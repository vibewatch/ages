import { h } from './dom.ts';

/** A view of the side panel and how to close it. */
interface PanelView { el: HTMLElement; close: () => void }

/**
 * The side panel: a stack of views floating between the headline and the line key — the learning path at the root,
 * then a lesson, the quiz and the card with its 3D view (which unfolds the Wikipedia reader beside itself). A view
 * shows itself by un-hiding; the most recently shown one sits on top, and `pop()` (Esc, a close button) closes it to
 * reveal the one beneath. On phones the panel is a bottom sheet above the timeline. Everything else — 时期详情,
 * Explore, settings — is a popover.
 */
export class Panel {
  readonly el: HTMLElement;
  private order: HTMLElement[] = [];
  private views: PanelView[];
  private shownTop: HTMLElement | null = null;
  /** what had focus outside the panel when the stack opened, to hand it back once the stack is empty */
  private opener: HTMLElement | null = null;
  /** what had focus in a view when another came on top of it, to hand it back when that one closes */
  private left = new WeakMap<HTMLElement, HTMLElement>();
  onChange: () => void = () => {};

  constructor(views: PanelView[]) {
    this.views = views;
    this.el = h('div', { class: 'panel panel-l' }, ...views.map(v => v.el));
    // views open and close themselves (a lesson ends, a card is replaced): the stack follows their `hidden`
    const mo = new MutationObserver(recs => {
      for (const r of recs) {
        const v = r.target as HTMLElement;
        this.order = this.order.filter(x => x !== v);
        if (!v.hidden) this.order.push(v);
      }
      this.apply();
    });
    for (const { el: v } of views) {
      v.classList.add('view');
      if (!v.hidden) this.order.push(v);
      mo.observe(v, { attributes: true, attributeFilter: ['hidden'] });
    }
    this.apply();
  }

  get open(): boolean { return this.order.length > 0; }
  /** The view on top. */
  get top(): HTMLElement | null { return this.order[this.order.length - 1] ?? null; }
  /** Whether `el` is in the stack (shown, on top or beneath). */
  has(el: HTMLElement): boolean { return this.order.includes(el); }

  /** Names the control that is opening the stack when it cannot keep focus meanwhile (the search box lets go as it
   * picks): closing the stack hands focus back to it. No effect while the stack is open. */
  openedFrom(el: HTMLElement): void {
    if (!this.order.length) this.opener = el;
  }

  /** Closes the view on top; false when the stack is empty. */
  pop(): boolean {
    const top = this.top;
    if (!top) return false;
    this.views.find(v => v.el === top)?.close();
    return true;
  }

  private apply(): void {
    this.order.forEach((v, i) => { v.style.zIndex = String(i + 1); v.classList.toggle('top', i === this.order.length - 1); });
    for (const v of this.el.children) if (!this.order.includes(v as HTMLElement)) v.classList.remove('top');
    this.el.classList.toggle('on', this.order.length > 0);
    this.follow();
    this.onChange();
  }

  /**
   * Keyboard focus follows the stack: a view coming on top takes it (its heading), so the next Tab stays in what was
   * just opened; closing the top view hands it to the view beneath (to the control that opened the closed one, when
   * it is still there), or back to the button that opened the stack once it is empty. Focus in a field outside the
   * panel stays put, and so does focus in a stepper that drives the panel (`data-steps-panel`: a keyboard user arrowing
   * through a trail's stops keeps their place while the card follows).
   */
  private follow(): void {
    const top = this.top;
    if (top === this.shownTop) return;
    const was = this.shownTop;
    this.shownTop = top;
    const at = document.activeElement as HTMLElement | null;
    const field = !!at && !this.el.contains(at) && at.matches('input, select, textarea');
    const keep = field || (!!at && !!at.closest('[data-steps-panel]'));
    if (!was && top && !field && at && at !== document.body && !this.el.contains(at)) this.opener = at;
    // covered: the view beneath remembers its control that opened the new one (an episode's link, a lesson's 详情)
    if (was && top && was !== top && this.order.includes(was) && at && was.contains(at)) this.left.set(was, at);
    if (!top) {
      // the stack is empty: the opener is forgotten either way, and gets focus back unless focus moved on to a field
      // — except while a stepper that drives the panel is on show (a trail's bar): the card closed was its stop, so focus
      // goes back to the stop's control in the bar, not to whatever had focus when the trail began (the 专题 tab)
      const o = this.opener;
      this.opener = null;
      if (keep) return;
      const stepper = document.querySelector<HTMLElement>('[data-steps-panel]:not([hidden])');
      // (the current stop first: a selector list would match in document order, and the first stop's dot comes before it)
      const back = stepper?.querySelector<HTMLElement>('[aria-selected="true"]') ?? stepper?.querySelector<HTMLElement>('button:not(:disabled)') ?? o;
      if (back?.isConnected) back.focus({ preventScroll: true });
      return;
    }
    if (keep) return;
    // back on top: focus returns to the control it had when covered, while that is still on show
    const back = this.left.get(top);
    this.left.delete(top);
    if (back?.isConnected && top.contains(back) && back.getClientRects().length) { back.focus({ preventScroll: true }); return; }
    const head = top.querySelector<HTMLElement>('h1, h2, h3');
    if (head) { head.tabIndex = -1; head.focus({ preventScroll: true }); }
    else top.querySelector<HTMLElement>('button, [href], input, select, [tabindex]:not([tabindex="-1"])')?.focus({ preventScroll: true });
  }
}
