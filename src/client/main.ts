import { App } from './app/app.ts';
import { lang, onLang, setLang, t } from './lib/i18n.ts';
import { readLink } from './lib/link.ts';
import { load } from './lib/storage.ts';
import { h } from './ui/dom.ts';
import { initTips } from './ui/tip.ts';

/** Boot: picks the rendering cost, starts the app (src/client/app/) and reports what keeps it from starting. */
const params = new URLSearchParams(location.search);

/** The name of the device's WebGL 2 renderer ('' when the browser hides it), or null without WebGL 2. */
function webgl(): string | null {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return null;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(gl.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? '');
    // (the probe's context is given back at once: browsers allow only a few)
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return name;
  } catch { return null; }
}
const gpu = webgl();
// ?lowfx forces low cost; otherwise the saved Settings choice, else low only on very weak devices: two cores or fewer,
// or no graphics hardware at all (a software renderer — what Chrome falls back to when the GPU is blocklisted — spends
// tens of seconds compiling the full-quality shaders and draws a few frames a second)
const savedQuality = load<'low' | 'high' | null>('quality', null, v => v === 'low' || v === 'high');
const lowfx = params.has('lowfx') || (savedQuality
  ?? ((navigator.hardwareConcurrency ?? 4) <= 2 || /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu ?? '') ? 'low' : 'high')) === 'low';
/** the quality was picked for this device (nothing saved in Settings, no ?lowfx): Settings says so */
const qualityAuto = !params.has('lowfx') && savedQuality === null;

/** Replaces the boot screen with a message (and a reload button when retrying can help). */
function fatal(msg: string, retry: boolean): void {
  document.getElementById('boot')?.remove();
  root.querySelector('.nogl')?.remove();
  root.append(h('div', { class: 'nogl', role: 'alert' },
    h('p', { text: msg }),
    retry ? h('button', { type: 'button', class: 'btn primary', text: t('reload'), onclick: () => location.reload() }) : null));
}

// offline support (production builds only; see src/client/sw.js)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  // a new version is installed and waiting: it takes over (and the page reloads into it) at once only if the visitor has
  // not started yet; otherwise a small notice offers the reload and the page is never reloaded under them — a quiz,
  // lesson, story or presentation in progress keeps its place (the update also applies once every tab is closed)
  let used = false;
  let chose = false;
  let pending: ServiceWorker | null = null;
  // the notice: offered once (with the waiting worker, or null when another tab already took the new version over),
  // until the visitor reloads or puts it off
  let offered: { w: ServiceWorker | null } | null = null;
  let dismissed = false;
  // the polite live region is in the page from the start and the notice is put into it, so screen readers announce it
  // (a region inserted together with its text is often not read out)
  const live = h('div', { class: 'sw-live', role: 'status', 'aria-live': 'polite' });
  document.body.append(live);
  const app = document.getElementById('app');
  // never over a projected presentation: the notice waits while presenting and appears once it ends
  const presenting = () => !!app?.classList.contains('present-on');
  // (called on every class change of #app: an unchanged notice is left alone, so it is not announced again; a language
  // switch rebuilds it, and a focused button keeps focus in its replacement)
  const show = (relabel = false) => {
    const on = !!offered && !dismissed && !presenting();
    const had = live.firstElementChild;
    if (!on) { if (had) live.replaceChildren(); return; }
    if (had && !relabel) return;
    const act = had?.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.act : undefined;
    const w = offered!.w;
    live.replaceChildren(h('div', { class: 'sw-note' },
      h('span', { text: t('updReady') }),
      h('button', {
        type: 'button', class: 'btn primary', 'data-act': 'sw-reload', text: t('reload'),
        onclick: () => {
          chose = true;
          if (w?.state === 'installed') w.postMessage('takeOver');
          else location.reload();
        },
      }),
      h('button', { type: 'button', class: 'btn', 'data-act': 'sw-later', text: t('later'), onclick: () => { dismissed = true; show(); } })));
    if (act) live.querySelector<HTMLElement>(`[data-act="${act}"]`)?.focus({ preventScroll: true });
  };
  const offer = (w: ServiceWorker | null) => {
    if (offered) return;
    offered = { w };
    show();
  };
  onLang(() => { if (live.firstElementChild) show(true); });
  if (app) new MutationObserver(() => show()).observe(app, { attributes: true, attributeFilter: ['class'] });
  for (const ev of ['pointerdown', 'keydown', 'wheel'] as const) {
    addEventListener(ev, () => {
      used = true;
      // a waiting version this page could not adopt (another tab was open): offer it now
      if (pending?.state === 'installed') offer(pending);
    }, { once: true, capture: true, passive: true });
  }
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshing) return;
    // another tab took the new version over: a page in use only gets the notice
    if (used && !chose) { offer(null); return; }
    refreshing = true;
    location.reload();
  });
  const adopt = (w: ServiceWorker | null) => {
    if (!w || !hadController) return;
    if (used) offer(w);
    else { pending = w; w.postMessage('skipWaiting'); }
  };
  addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { updateViaCache: 'none' })
      .then(reg => {
        // (an automated browser that blocks service workers resolves with nothing)
        if (!reg) return;
        if (reg.waiting) adopt(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const w = reg.installing;
          w?.addEventListener('statechange', () => { if (w.state === 'installed') adopt(w); });
        });
      })
      .catch(err => console.warn('Offline support could not be registered.', err));
  });
}

const root = document.getElementById('app')!;
// a link's &lang= is followed for this visit without replacing the language the learner chose
const linkLang = readLink().lang;
setLang(linkLang ?? lang, !linkLang);
initTips();
if (gpu === null) {
  fatal(t('webgl'), false);
} else {
  try {
    const app = new App(root, document.getElementById('stage')!, lowfx, qualityAuto);
    (window as unknown as { __atlas: unknown }).__atlas = app;
    app.start().catch(err => {
      console.error(err);
      fatal(/webgl/i.test(String(err)) ? t('webgl') : t('loadFail'), true);
    });
  } catch (err) {
    // the renderer itself could not start (GPU blocklisted, context limit reached)
    console.error(err);
    fatal(t('webgl'), true);
  }
}
