import { expect, test, type Page } from '@playwright/test';
import { CHAPTER } from '../../src/shared/data/chapters.ts';
import { JOURNEYS } from '../../src/shared/data/corpus.ts';
import { ERAS } from '../../src/shared/data/eras.ts';
import { LESSON } from '../../src/shared/data/lessons/index.ts';
import { PLACE } from '../../src/shared/data/places.ts';
import { sceneryOf } from '../../src/shared/data/scenery.ts';
import { TRAIL } from '../../src/shared/data/trails.ts';
import { markPoints, mockWikipedia, nextFrames, openApp, setMapPose, settleMap, shot, state, watchErrors } from './helpers.ts';

/** The language switch is a standalone toggle button in the top-right toolbar. */
async function switchLang(page: Page): Promise<void> {
  await page.locator('.b-lang').click();
}

/** Practice & review lives at the foot of the learning path: the quiz and the textbook course. */
async function practice(page: Page, act: 'path-quiz' | 'path-course'): Promise<void> {
  const path = page.locator('[data-testid=path]');
  if (!(await path.isVisible())) await page.locator('.b-path').click();
  await path.locator(`[data-act=${act}]`).click();
}

/** Unfolds a card or period section (reference material starts folded). */
async function unfold(page: Page, sel: string): Promise<void> {
  const d = page.locator(sel).first();
  if (!(await d.evaluate(el => (el as HTMLDetailsElement).open))) await d.locator(':scope > summary').click();
}

test.describe('Ages atlas', () => {
  test('localizes the initial loading screen before app scripts load', async ({ browser }) => {
    const cases = [
      { url: '/?lang=en#y=-221', saved: '"zh"', locale: 'zh-CN', expected: 'AGES' },
      { url: '/?lang=zh#lang=en', saved: '"zh"', locale: 'zh-CN', expected: 'AGES' },
      { url: '/?lang=en#lang=invalid', saved: '"zh"', locale: 'zh-CN', expected: 'AGES' },
      { url: '/', saved: '"en"', locale: 'zh-CN', expected: 'AGES' },
      { url: '/', saved: 'blocked', locale: 'en-US', expected: 'AGES' },
      { url: '/?lang=en#lang=zh', saved: '"en"', locale: 'en-US', expected: '长河' },
    ];
    for (const c of cases) {
      const ctx = await browser.newContext({ locale: c.locale, serviceWorkers: 'block' });
      try {
        const page = await ctx.newPage();
        await page.addInitScript(saved => {
          if (saved === 'blocked') Object.defineProperty(window, 'localStorage', { get() { throw new Error('storage blocked'); } });
          else localStorage.setItem('ages:lang', saved);
        }, c.saved);
        await page.route('**/*', route => route.request().resourceType() === 'script' ? route.abort() : route.continue());
        await page.goto(c.url);
        expect.soft(await page.locator('.boot-mark-title').textContent(), JSON.stringify(c)).toBe(c.expected);
        if (c.expected === 'AGES') expect.soft(await page.locator('#boot').textContent()).not.toMatch(/[\u4e00-\u9fff]/);
      } finally { await ctx.close(); }
    }
  });

  test('keeps quizzes and card navigation separate from timeline playback', async ({ page }) => {
    await openApp(page, 'y=700&lang=en');
    await page.locator('.tl-play').click();
    await practice(page, 'path-quiz');
    expect.soft(await page.evaluate(() => (window as any).__atlas.timeline.playing)).toBe(false);
    await page.locator('.qz-mode[data-mode=locate]').click();
    await page.locator('.quiz [data-act=start]').click();
    await expect(page.locator('#stage')).toHaveClass(/picking/);
    await page.locator('.search .q').fill('Kaifeng');
    await page.locator('.hits li').filter({ hasText: 'Kaifeng' }).first().click();
    await expect(page.locator('.card h2')).toBeVisible();
    expect.soft(await page.locator('.quiz').evaluate(el => (el as HTMLElement).hidden)).toBe(true);
    expect.soft(await page.locator('#stage').getAttribute('class')).not.toContain('picking');
    expect.soft(await page.evaluate(() => (window as any).__atlas.timeline.playing)).toBe(false);

    await page.locator('.tl-play').click();
    await page.locator('.search .q').fill('Zheng He');
    await page.locator('.hits li').filter({ hasText: 'Voyages of Zheng He' }).first().click();
    await expect.poll(() => page.evaluate(() => {
      const app = (window as any).__atlas;
      return { year: app.timeline.year, mapYear: app.atlas.year, playing: app.timeline.playing };
    })).toEqual({ year: 1405, mapYear: 1405, playing: false });
  });

  test('keeps the column\'s tools inside narrow phones, under the headline @mobile', async ({ page }) => {
    await openApp(page, 'y=700&lang=en');
    for (const width of [320, 360, 393]) {
      await page.setViewportSize({ width, height: 800 });
      const bounds = await page.evaluate(() => {
        const box = (s: string) => {
          const r = document.querySelector(s)!.getBoundingClientRect();
          return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
        };
        return { tools: box('.tools'), head: box('.tl-head'), tabs: box('.col-tabs') };
      });
      // the sheet: the "now" (era, year, transport) first, then the tabs, then search and settings
      expect.soft(bounds.tools.left, `toolbar inside ${width}px screen`).toBeGreaterThanOrEqual(0);
      expect.soft(bounds.tools.right).toBeLessThanOrEqual(width);
      expect.soft(bounds.head.right).toBeLessThanOrEqual(width);
      expect.soft(bounds.head.bottom, `headline above the tabs at ${width}px`).toBeLessThanOrEqual(bounds.tabs.top + 1);
      expect.soft(bounds.tabs.bottom, `tabs above the tools at ${width}px`).toBeLessThanOrEqual(bounds.tools.top + 1);
    }
    await page.locator('.b-lang').tap();
    await expect(page.locator('.b-lang')).toHaveText('EN');

    // a lesson's check (随堂检测) on a 390×844 phone: every option of a question is in view without scrolling, and
    // an answer's verdict comes into view
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => { location.hash = 'lesson=g7a-3&lang=zh'; });
    const ls = page.locator('[data-testid=lesson]');
    await expect(ls).toBeVisible();
    while (await ls.locator('.ls-h, [data-testid=lesson-recall]').count()) await ls.locator('[data-act=next]').click();
    await expect(ls.locator('.ls-q')).toBeVisible();
    await page.locator('.app-col').evaluate(el => Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished)));
    let seen = 0;
    for (let i = 0; i < LESSON.get('g7a-3')!.checks.length; i++) {
      await expect(ls.locator('.ls-q')).toBeVisible();
      const opts = ls.locator('.ls-opts .ls-opt');
      const n = await opts.count();
      if (!n) break; // a question answered on the map
      for (let k = 0; k < n; k++) await expect(opts.nth(k), `question ${i + 1}, option ${k + 1} in view`).toBeInViewport({ ratio: 1 });
      seen++;
      if (await ls.locator('[data-act=check]').count()) {
        const open = ls.locator('.ls-opts .ls-opt:not([disabled])');
        while (await open.count()) await open.first().tap();
        await ls.locator('[data-act=check]').tap();
      } else {
        await opts.first().tap();
      }
      await expect(ls.locator('.ls-res')).toBeInViewport();
      await ls.locator('[data-act=next]').tap();
    }
    expect(seen).toBeGreaterThan(0);
  });

  test('boots into the map and switches between English and Chinese', async ({ page }) => {
    const errs = watchErrors(page);
    await page.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        (window as any).__bootText = document.getElementById('boot')?.textContent ?? '';
      });
    });
    await openApp(page, 'y=-221&lang=en');
    const bootText = await page.evaluate(() => (window as any).__bootText as string);
    expect(bootText).toContain('AGES');
    expect(bootText).not.toMatch(/[\u4e00-\u9fff]/);
    let s = await state(page);
    expect(s).toMatchObject({ ready: true, year: -221, lang: 'en', snapshot: expect.stringMatching(/qin/) });
    await expect(page.locator('.tl-year')).toHaveText('221 BCE');
    await expect(page.locator('.brand b')).toHaveText('Ages');
    await expect(page.locator('.tools .b-lang')).toHaveText('中');
    await expect(page.locator('.settings .langs')).toHaveCount(0);
    // the dynasty's name is on the map (it may give way to the chapter's numbered pins), and polity names show
    await expect(page.locator('.labels .polity[data-polity=qin]')).toHaveText('Qin Empire');
    await expect(page.locator('.labels .polity.on').first()).toBeVisible();
    await shot(page, 'desktop-home-en');

    await switchLang(page);
    await expect(page.locator('html')).toHaveAttribute('lang', /^zh/);
    await expect(page.locator('.tl-year')).toHaveText('前221年');
    await expect(page.locator('.search .q')).toHaveAttribute('placeholder', /搜索/);
    await expect(page.locator('.an-era-n', { hasText: '唐' })).toHaveCount(1);
    await expect(page.locator('.labels .polity[data-polity=qin]')).toHaveText('秦朝');
    expect(page.url()).toContain('lang=zh');
    s = await state(page);
    expect(s.lang).toBe('zh');
    await shot(page, 'desktop-home-zh');

    // controls show the app's own tooltip, never the browser's: titles are lifted into data-tip, and it follows the language
    const details = page.locator('.b-details');
    await details.hover();
    await expect(page.locator('.uitip')).toHaveText('时期详情');
    await expect(details).not.toHaveAttribute('title', /.*/);
    await expect(page.locator('[title]')).toHaveCount(0);
    await page.mouse.move(400, 400);
    await expect(page.locator('.uitip')).toBeHidden();

    // the transport sits on the "now" row, right of the year, inside the column
    const ctl = (await page.locator('.tl-ctl').boundingBox())!;
    const yr = (await page.locator('.tl-year').boundingBox())!;
    const col = (await page.locator('.app-col').boundingBox())!;
    expect(ctl.x).toBeGreaterThanOrEqual(yr.x + yr.width);
    expect(ctl.x + ctl.width).toBeLessThanOrEqual(col.x + col.width);
    expect(ctl.y).toBeLessThan(yr.y + yr.height);

    // 本时期, 专题 and settings are pages over the annals, one at a time
    await details.click();
    await expect(page.locator('.pv')).toBeVisible();
    await page.locator('.b-hub').click();
    await expect(page.locator('.hub')).toBeVisible();
    await expect(page.locator('.pv')).toBeHidden();
    await expect(details).toHaveAttribute('aria-expanded', 'false');
    await page.keyboard.press('Escape');
    await expect(page.locator('.hub')).toBeHidden();

    // the choice persists across reloads
    await page.goto('/?lowfx=1');
    await expect.poll(() => page.evaluate(() => (window as any).__atlas?.ready)).toBe(true);
    expect((await state(page)).lang).toBe('zh');
    expect(errs).toEqual([]);
  });

  test('search opens an event card with key points, people and textbook units', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=1000&lang=en');
    await page.keyboard.press('/');
    await expect(page.locator('.search .q')).toBeFocused();
    await page.keyboard.type('Zheng He');
    const hit = page.locator('.hits li', { hasText: 'Voyages of Zheng He' }).first();
    await expect(hit).toBeVisible();
    await hit.click();
    const card = page.locator('.card');
    await expect(card).toBeVisible();
    await expect(card.locator('h2')).toContainText('Zheng He');
    await expect(card).toContainText('Key points');
    await expect(card).toContainText('Grade');
    await expect.poll(async () => (await state(page)).event).toBe('zhenghe');
    const s = await state(page);
    expect(s.year).toBe(1405);
    expect(s.snapshot).toMatch(/ming/);
    expect(s.fx.event).toBeGreaterThan(0);
    expect(page.url()).toContain('e=zhenghe');
    // keyboard focus lands on the card's heading, so the next Tab stays in the card
    await expect(card.locator('h2')).toBeFocused();

    // next / previous event, then close with Escape
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await state(page)).event).not.toBe('zhenghe');
    await page.keyboard.press('ArrowLeft');
    await expect.poll(async () => (await state(page)).event).toBe('zhenghe');
    await expect(card.locator('h2')).toBeFocused();
    await shot(page, 'desktop-event-card');
    await page.keyboard.press('Escape');
    await expect(card).toBeHidden();
    expect(errs).toEqual([]);
  });

  test('preserves place deep links across language changes and conflicting legacy query parameters', async ({ page }) => {
    await openApp(page, 'p=kaifeng&y=1100&lang=en', 'lowfx=1&event=qin_unify');
    await expect(page.locator('.card h2')).toHaveText('Bianjing');
    expect((await state(page)).year).toBe(1100);

    await switchLang(page);
    await expect(page).toHaveURL(/#p=kaifeng&y=1100&lang=zh$/);
    await page.evaluate(() => { location.hash = '#p=kaifeng&y=1200&lang=zh'; });
    await expect.poll(async () => (await state(page)).year).toBe(1200);
    await expect(page.locator('.card h2')).toHaveText('汴梁');
    await page.reload();
    await expect.poll(() => page.evaluate(() => !!(window as any).__atlas?.ready), { timeout: 120_000 }).toBe(true);
    await expect(page.locator('.card h2')).toHaveText('汴梁');
    expect((await state(page)).year).toBe(1200);
  });

  test('builds models on the main thread when workers are blocked', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('ages:quality', '"high"');
      Object.defineProperty(window, 'Worker', {
        configurable: true,
        value: class { constructor() { throw new Error('workers blocked'); } },
      });
    });
    await openApp(page, 'e=qin_unify&lang=en', '');
    await expect(page.locator('.nogl')).toHaveCount(0);
    await expect(page.locator('.card h2')).toBeVisible();
    await expect.poll(async () => (await state(page)).fx.event, { timeout: 90_000 }).toBeGreaterThan(0);
  });

  test('keeps the base terrain usable when posting to its detail worker fails', async ({ page }) => {
    const errs = watchErrors(page);
    await page.addInitScript(() => {
      localStorage.setItem('ages:quality', '"high"');
      sessionStorage.setItem('detail-posted', 'no');
      sessionStorage.setItem('detail-terminated', 'no');
      window.Worker = new Proxy(window.Worker, {
        construct(target, args) {
          if (String(args[0]).includes('detail.worker-')) {
            return {
              postMessage() { sessionStorage.setItem('detail-posted', 'yes'); throw new Error('terrain post blocked'); },
              terminate() { sessionStorage.setItem('detail-terminated', 'yes'); },
            };
          }
          return Reflect.construct(target, args);
        },
      });
    });
    await openApp(page, 'y=1405&lang=en', '');
    await setMapPose(page, { lon: 110, lat: 34, dist: 12, tilt: 0.8 });
    await expect.poll(() => page.evaluate(() => sessionStorage.getItem('detail-posted'))).toBe('yes');
    await expect.poll(() => page.evaluate(() => sessionStorage.getItem('detail-terminated'))).toBe('yes');
    expect(errs).toEqual([]);
  });

  test('plays an animated story with captions, pause and stop', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'e=qin_unify&lang=zh');
    await page.locator('[data-act=play]').click();
    await page.evaluate(() => { (window as any).__atlas.player.speed = 4; });
    await expect(page.locator('.caption')).toBeVisible();
    await expect(page.locator('.card')).toHaveCSS('opacity', '0');
    await expect.poll(async () => (await state(page)).captions, { timeout: 60_000 }).toMatch(/秦|韩/);
    await expect.poll(async () => (await state(page)).fx.story, { timeout: 90_000 }).toBeGreaterThan(0);
    await shot(page, 'desktop-story-qin');
    expect(await page.evaluate(() => {
      const app = (window as any).__atlas;
      return [app.atlas.view.renderer, app.card.preview.renderer].flatMap(r => {
        const gl = r.getContext();
        return r.info.programs.filter((p: any) => !gl.getProgramParameter(p.program, gl.LINK_STATUS))
          .map((p: any) => gl.getProgramInfoLog(p.program));
      });
    })).toEqual([]);

    await page.keyboard.press('Space');
    await expect.poll(async () => (await state(page)).story).toBe('paused');
    await page.keyboard.press('Space');
    await expect.poll(async () => (await state(page)).story).toBe('playing');
    await page.locator('.caption [aria-label="停止"]').click();
    await expect.poll(async () => (await state(page)).story).toBe('idle');
    await expect(page.locator('.caption')).toBeHidden();
    await expect(page.locator('.card')).toHaveCSS('opacity', '1');
    expect((await state(page)).fx.story).toBe(0);
    // the dynasty's landmarks and people stand on the map; a story only orbiting the camera offers no Play button
    await expect.poll(async () => (await state(page)).fx.scenery).toBeGreaterThan(3);
    // Crowded scenery returns when zooming in, rather than overlapping the selected event or territory name.
    // (the dynasty's figures come back once the story's own actors are cleared)
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.marks.some((x: any) => x.key === 'person:qinshihuang')), { timeout: 30_000 }).toBe(true);
    const at = await page.evaluate(() => {
      const a = (window as any).__atlas.atlas, m = a.marks.find((x: any) => x.key === 'person:qinshihuang');
      return { lon: a.geo.lon(m.g.position.x), lat: a.geo.lat(m.g.position.z) };
    });
    await setMapPose(page, { lon: at.lon, lat: at.lat - 0.3, dist: 8, tilt: 0.8 });
    await expect.poll(async () => (await markPoints(page)).some(m => m.title === '秦始皇')).toBe(true);
    await page.goto('/?lowfx=1#e=houmuwu&lang=zh');
    await expect(page.locator('.card h2')).toHaveText(/后母戊鼎/);
    await expect(page.locator('.card [data-act=play]')).toHaveCount(0);
    expect(errs).toEqual([]);
  });

  test('only draws and uploads live effects, including after pause, expiry and pool reuse', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=-221&lang=en');
    await page.evaluate(() => {
      const a = (window as any).__atlas.atlas, r = a.view.renderer, gl = r.getContext();
      const pool = new a.fx.particles.pools[0].constructor(4, true);
      const missiles = new a.fx.missiles.constructor();
      const scene = new a.view.scene.constructor();
      scene.add(pool.points, missiles.arrows, missiles.stones);
      const p = a.view.controls.target.clone();
      const check = (ok: boolean, message: string) => { if (!ok) throw new Error(message); };
      const spawn = (life: number) => pool.spawn(p.x, p.y + 1, p.z, 0, 0.1, 0, life, 0.1, [1, 0.6, 0.2], 0);
      let bytes = 0, hits = 0;
      const upload = gl.bufferSubData;
      gl.bufferSubData = function (...args: any[]) {
        bytes += args[2].BYTES_PER_ELEMENT * (args[4] || args[2].length - (args[3] || 0));
        return upload.apply(this, args);
      };
      const draw = () => { bytes = 0; r.render(scene, a.view.camera); };
      const step = (dt: number) => { pool.step(dt, 500); missiles.step(dt); };
      const versions = () => [
        ...Object.values(pool.points.geometry.attributes).map((a: any) => a.version),
        missiles.arrows.instanceMatrix.version, missiles.stones.instanceMatrix.version,
      ].join(',');
      try {
        check(!a.view.scene.matrixAutoUpdate && !a.fx.root.matrixAutoUpdate, 'Scene and fx root must freeze auto matrix updates');
        check(a.terrain.mesh.children.length === 24, 'Terrain must be split into 24 frustum-cullable spatial tiles');
        r.render(a.view.scene, a.view.camera);
        let forced = 0;
        const origMul = a.terrain.mesh.matrixWorld.multiplyMatrices;
        a.terrain.mesh.matrixWorld.multiplyMatrices = function (...args: any[]) {
          forced++;
          return origMul.apply(this, args);
        };
        try {
          r.render(a.view.scene, a.view.camera);
        } finally {
          a.terrain.mesh.matrixWorld.multiplyMatrices = origMul;
        }
        check(forced === 0, 'Static terrain mesh must not recompute matrixWorld on subsequent renders');

        step(0.1); draw();
        check(r.info.render.calls === 0 && bytes === 0, 'Empty pools must not draw or upload');
        spawn(0.2); spawn(2);
        missiles.fire('arrow', p, p.clone().addScalar(1), 1, 0.2, 1, () => hits++);
        missiles.fire('stone', p, p.clone().addScalar(1), 1, 0.6, 1, () => hits++);
        step(0.05); draw(); // Allocate the buffers before checking subrange uploads.
        step(0.05); draw();
        check(r.info.render.points === 2, 'Only the two occupied particle slots should draw');
        check(bytes === 2 * 32 + 2 * 64, `Expected two particles and two matrices, uploaded ${bytes} bytes`);
        const paused = versions();
        pool.step(0, 750); missiles.step(0); draw();
        check(bytes === 0 && versions() === paused, 'Paused effects must reuse GPU buffers');
        check(pool.points.material.uniforms.uPx.value === 750, 'Paused particles must still respond to projection changes');

        step(0.2); draw();
        check(hits === 1 && !missiles.arrows.visible && missiles.stones.visible, 'Expired arrows must hide and hit once');
        check(r.info.render.points === 1 && pool.points.geometry.drawRange.start === 1, 'Expired leading particles must leave the draw range');
        step(0.5); draw();
        check(hits === 2 && !missiles.stones.visible && bytes === 32, 'Only the surviving particle should upload');

        pool.clear(); missiles.clear(); draw();
        check(r.info.render.calls === 0 && bytes === 0, 'Clearing effects must immediately hide them');
        for (let i = 0; i < 6; i++) spawn(i < 4 ? 0.1 : 2);
        step(0.2); draw();
        check(r.info.render.points === 2 && pool.live === 2, 'Wrapping a full pool must preserve the newest particles');
        step(3); draw();
        check(r.info.render.calls === 0, 'An exhausted pool must stop drawing');
        spawn(2); step(0.1); draw();
        check(r.info.render.points === 1 && pool.points.geometry.drawRange.start === 2, 'An exhausted pool must become visible again');

        // Several simulation steps can occur without rendering (for example, while the parent is hidden).
        step(0.1); spawn(2); step(0.1);
        const ranges = pool.points.geometry.getAttribute('position').updateRanges;
        check(ranges.length === 1 && ranges[0].start === 6 && ranges[0].count === 6, 'Pending uploads must retain all changed slots in one range');
        draw();
        check(r.info.render.points === 2 && bytes === 64, 'Both pending particles must upload together');
        step(3); draw();
        const idle = versions();
        step(0.1); draw();
        check(bytes === 0 && versions() === idle && r.info.render.calls === 0, 'Expired pools must stay idle');
        spawn(2);
        missiles.fire('arrow', p, p.clone().addScalar(1), 1, 2, 1);
        step(0); draw();
        check(r.info.render.points === 1 && missiles.arrows.count === 1, 'New effects must initialize even when the clock is paused');
      } finally {
        gl.bufferSubData = upload;
        for (const o of scene.children) { o.geometry.dispose(); o.material.dispose(); }
      }
    });
    expect(errs).toEqual([]);
  });

  test('timeline scrubbing and deep links change the territory map', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=1405&lang=en');
    expect((await state(page)).snapshot).toMatch(/ming/);
    await expect(page.locator('.tl-era')).toHaveText('Ming dynasty');

    // the dynasty ruler steps an era at a time from the keyboard
    const ruler = page.locator('.an-ruler');
    await ruler.focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(async () => (await state(page)).year).toBe(1644);
    await expect(page.locator('.tl-era')).toHaveText('Qing dynasty');

    // a press near its foot jumps to today
    const box = (await ruler.boundingBox())!;
    const before = (await state(page)).year;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height * 0.995);
    await expect.poll(async () => (await state(page)).year).toBeGreaterThan(before);
    await expect.poll(async () => (await state(page)).snapshot).toMatch(/^prc/);
    expect((await state(page)).year).toBeGreaterThan(1949);
    expect(page.url()).toContain('y=');

    await page.goto('/?lowfx=1#y=-260&lang=en');
    await expect.poll(async () => (await state(page)).snapshot).toMatch(/zhanguo/);
    expect(errs).toEqual([]);
  });

  test('Wikipedia reader shows the article, switches language and handles offline', async ({ page }) => {
    const errs = watchErrors(page);
    const seen = await mockWikipedia(page);
    await openApp(page, 'e=zhenghe&lang=en');
    const wBtn = page.locator('.card [data-act=wiki]');
    await wBtn.click();
    const reader = page.locator('.reader');
    await expect(reader).toBeVisible();
    // it takes the card's place in the column; there is no separate drawer
    await expect(wBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.card-main')).toBeHidden();
    const col = (await page.locator('.app-col').boundingBox())!;
    // (polled: it slides in)
    await expect.poll(async () => (await reader.boundingBox())!.x).toBeGreaterThanOrEqual(col.x - 1);
    const rd = (await reader.boundingBox())!;
    expect(rd.x + rd.width).toBeLessThanOrEqual(col.x + col.width + 1);
    expect(await page.locator('.panel-r').count()).toBe(0);
    await expect(reader).toContainText('is a mock article used in tests.');
    await expect(reader).toContainText('Background');
    // sections read straight through: headings and paragraphs, nothing folded
    await expect(reader.locator('details')).toHaveCount(0);
    await expect(reader.locator('h3', { hasText: 'Background' })).toBeVisible();
    await expect(reader).not.toContainText('Should not be shown');
    await expect(reader).toContainText('CC BY-SA');
    await expect(reader.locator('a[href^="https://en.wikipedia.org/wiki/"]').first()).toBeVisible();
    await shot(page, 'desktop-wikipedia');

    await reader.locator('.seg button', { hasText: '中文' }).click();
    await expect(reader).toContainText('是一个用于测试的条目');
    expect(seen.some(x => x.startsWith('zh:'))).toBe(true);
    // folds back into the card from its header, or from the W button
    await reader.locator('header [aria-label="Fold away"]').click();
    await expect(reader).toBeHidden();
    await expect(page.locator('.card')).toBeVisible();
    await expect(wBtn).toHaveAttribute('aria-expanded', 'false');
    await wBtn.click();
    await expect(reader).toBeVisible();
    await reader.locator('header [aria-label="Fold away"]').click();
    await expect(reader).toBeHidden();

    await page.unrouteAll({ behavior: 'ignoreErrors' });
    await mockWikipedia(page, 'offline');
    await page.goto('/?lowfx=1#e=qin_unify&lang=en');
    await expect.poll(() => page.evaluate(() => (window as any).__atlas?.ready)).toBe(true);
    await page.locator('.card [data-act=wiki]').click();
    await expect(reader.locator('.rd-msg')).toBeVisible();
    await expect(reader.getByRole('button', { name: 'Retry' })).toBeVisible();
    expect(errs).toEqual([]);
  });

  test('quiz: answers when / where / order questions and shows the score', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=700&lang=en');
    await practice(page, 'path-quiz');
    await page.locator('[data-act=start]').click();
    const quiz = page.locator('.quiz');
    const total = await page.evaluate(() => (window as any).__atlas.quiz.qs.length);
    expect(total).toBeGreaterThan(3);
    const kinds = new Set<string>();
    for (let i = 0; i < total; i++) {
      const q = await page.evaluate(() => { const z = (window as any).__atlas.quiz; return z.qs[z.i]; });
      kinds.add(q.type);
      if (q.type === 'when') {
        await quiz.locator('.qz-opts .opt').nth(q.options.indexOf(q.answer)).click();
      } else if (q.type === 'where') {
        await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.view.flying), { timeout: 30_000 }).toBe(false);
        // Random answers can lie behind the quiz panel in the home view; pan them into clear map space.
        await setMapPose(page, { lon: q.lon, lat: q.lat, dist: 30, tilt: 0.8 });
        const pt = await page.evaluate(([lon, lat]) => (window as any).__atlas.screenOf(lon, lat), [q.lon, q.lat]);
        await page.mouse.click(pt.x, pt.y);
      } else {
        for (const id of q.answer) await quiz.locator(`.qz-opts .opt[data-id="${id}"]`).click();
        await quiz.locator('[data-act=check]').click();
      }
      await expect(quiz.locator('.qz-fb')).toContainText(/Correct/);
      if (i === 0) await shot(page, 'desktop-quiz');
      await quiz.locator('[data-act=next]').click();
    }
    await expect(quiz.locator('.qz-done')).toContainText(`${total}/${total}`);
    expect(kinds.size).toBeGreaterThanOrEqual(2);
    expect(errs).toEqual([]);
  });

  test('读图题: reads unlabelled maps — period, highlighted polity, which came first, what changed, and draws a border', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=700&lang=en');
    await practice(page, 'path-quiz');
    await page.locator('.qz-mode[data-mode=maps]').click();
    await page.locator('[data-act=start]').click();
    const quiz = page.locator('.quiz');
    const app = page.locator('#app');
    const total = await page.evaluate(() => (window as any).__atlas.quiz.qs.length);
    expect(total).toBe(9);
    const kinds = new Set<string>();
    for (let i = 0; i < total; i++) {
      const q = await page.evaluate(() => { const z = (window as any).__atlas.quiz; return z.qs[z.i]; });
      expect(q.type).toBe('map');
      kinds.add(q.kind);
      // the names, the year and the phase line are gone until the answer
      await expect(app).toHaveClass(/map-blind/);
      await expect(page.locator('.tl-head')).toBeHidden();
      await expect(page.locator('.labels > :visible')).toHaveCount(0);
      if (q.kind === 'first') {
        await quiz.locator('.qz-map[data-map="1"]').click();
        await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.year)).toBe(q.years[1]);
        await quiz.locator('.qz-map[data-map="0"]').click();
        await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.year)).toBe(q.years[0]);
      }
      if (q.kind === 'draw') {
        // territories hidden too; a click on the map adds a point, undo takes it back
        await expect(quiz.locator('[data-testid=draw-hint]')).toBeVisible();
        await expect(quiz.locator('[data-act=draw-done]')).toBeDisabled();
        const box = (await page.locator('canvas').first().boundingBox())!;
        await page.mouse.click(box.x + box.width * 0.62, box.y + box.height * 0.5);
        await expect(quiz.locator('[data-testid=draw-n]')).toContainText('1');
        await quiz.locator('[data-act=draw-undo]').click();
        await expect(quiz.locator('[data-testid=draw-n]')).toContainText('0');
        // trace the real border (its largest ring), as a careful learner would
        await page.evaluate((polity: string) => {
          const a = (window as any).__atlas.atlas;
          const rings: [number, number][][] = a.snapshot.regions.filter((r: any) => r.polity === polity).flatMap((r: any) => r.rings);
          const ring = rings.sort((x, y) => y.length - x.length)[0];
          const step = Math.max(1, Math.floor(ring.length / 40));
          for (let k = 0; k < ring.length; k += step) a.pickHandler(ring[k][0], ring[k][1]);
        }, q.polity);
        await shot(page, 'desktop-draw');
        await quiz.locator('[data-act=draw-done]').click();
        await expect(quiz.locator('.qz-fb')).toContainText(/Correct.*overlap/);
        await expect(app).not.toHaveClass(/map-blind/);
        await quiz.locator('[data-act=next]').click();
        continue;
      }
      if (i === 0) await shot(page, 'desktop-mapread');
      // the first answer is wrong on purpose: it goes to mistake review
      const pick = i === 0 ? (q.answer + 1) % q.options.length : q.answer;
      await quiz.locator('.qz-opts .opt').nth(pick).click();
      await expect(quiz.locator('.qz-fb')).toContainText(i === 0 ? /Not quite|Wrong|wrong/ : /Correct/);
      await expect(quiz.locator('[data-testid=quiz-explain]')).toBeVisible();
      await expect(app).not.toHaveClass(/map-blind/);
      await expect(page.locator('.tl-head')).toBeVisible();
      await quiz.locator('[data-act=next]').click();
    }
    await expect(quiz.locator('.qz-done')).toContainText(`${total - 1}/${total}`);
    expect(kinds).toEqual(new Set(['period', 'polity', 'first', 'change', 'draw']));
    const missed = await page.evaluate(() => [...(window as any).__atlas.progress.mistakes].filter((k: string) => k.startsWith('map:')));
    expect(missed).toHaveLength(1);
    await quiz.locator('[data-act=close], header [data-ib=close]').first().click();
    await expect(app).not.toHaveClass(/map-blind/);
    expect(errs).toEqual([]);
  });

  test('读图题 by chapter: a chapter’s map round only shows its own maps', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=700&lang=en');
    const path = page.locator('[data-testid=path]');
    if (!(await path.isVisible())) await page.locator('.b-path').click();
    await path.locator('.pl-head').nth(0).click();
    await expect(path.locator('[data-act=chapter-maps]')).toHaveCount(0);
    await path.locator('.pl-head').nth(4).click();
    await path.locator('[data-act=chapter-maps]').click();
    await expect(page.locator('.quiz')).toBeVisible();
    await expect(page.locator('#app')).toHaveClass(/map-blind/);
    const qs = await page.evaluate(() => (window as any).__atlas.quiz.qs);
    expect(qs).toHaveLength(6);
    for (const q of qs) if (q.kind !== 'first') { expect(q.years[0]).toBeGreaterThanOrEqual(581); expect(q.years[0]).toBeLessThanOrEqual(907); }
    expect(errs).toEqual([]);
  });

  test('mastery: answers raise mastery, the path shows it, my map lights it up and today’s review asks what is due', async ({ page }) => {
    const errs = watchErrors(page);
    // one event practised long ago (due), one missed after being right (weak)
    await page.addInitScript(() => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      const now = Date.now(), D = 86_400_000;
      localStorage.setItem('ages:mastery', JSON.stringify({
        shangyang: { s: now - 9 * D, r: 1, d: 'x', l: now - 6 * D },
        xuanzang: { s: now - 9 * D, r: 1, d: 'x', l: now - 8 * D, m: now - D },
      }));
    });
    await openApp(page, 'y=-221&lang=en');
    const path = page.locator('[data-testid=path]');
    if (!(await path.isVisible())) await page.locator('.b-path').click();
    await expect(path.locator('[data-testid=path-mastery]')).toContainText('2 to review');
    await expect(path.locator('[data-act=path-review]')).toContainText('2 to go');

    // my map: every event to know, marked by mastery, without numbers
    await path.locator('[data-act=my-map]').click();
    await expect(page.locator('#app')).toHaveClass(/my-map/);
    await expect.poll(() => page.locator('.labels .pin.fk').count()).toBeGreaterThan(40);
    await expect(page.locator('.labels .pin.fk[data-id=shangyang]')).toHaveAttribute('data-m', 'due');
    await expect(page.locator('.labels .pin.fk[data-id=xuanzang]')).toHaveAttribute('data-n', '!');
    // the map's labels come after the column (search, tabs, menus) in the keyboard's order
    expect(await page.evaluate(() => {
      const search = document.querySelector('.search .q')!, tabs = document.querySelector('.col-tabs')!, pin = document.querySelector('.labels .pin.fk')!;
      return [search, tabs].every(x => !!(x.compareDocumentPosition(pin) & Node.DOCUMENT_POSITION_FOLLOWING));
    })).toBe(true);
    await shot(page, 'desktop-my-map');
    await path.locator('[data-act=my-map]').click();
    await expect(page.locator('#app')).not.toHaveClass(/my-map/);

    // today's review asks the due events and answering right lifts them
    await path.locator('[data-act=path-review]').click();
    const quiz = page.locator('.quiz');
    const qs = await page.evaluate(() => (window as any).__atlas.quiz.qs);
    expect(qs.map((q: any) => q.key).sort()).toEqual(['when:xuanzang', 'where:shangyang']);
    for (let i = 0; i < qs.length; i++) {
      const q = await page.evaluate(() => { const z = (window as any).__atlas.quiz; return z.qs[z.i]; });
      if (q.type === 'when') await quiz.locator('.qz-opts .opt').nth(q.options.indexOf(q.answer)).click();
      else {
        // answered by keyboard: the crosshair steps 12 px per arrow to the place, Enter picks
        await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.view.flying), { timeout: 30_000 }).toBe(false);
        await setMapPose(page, { lon: q.lon, lat: q.lat, dist: 30, tilt: 0.8 });
        await quiz.locator('[data-act=pick-keys]').click();
        const cursor = page.locator('.pick-cursor');
        await expect(cursor).toBeFocused();
        const steps = await page.evaluate(([lon, lat]) => {
          const app = (window as any).__atlas, r = app.atlas.view.canvas.getBoundingClientRect();
          const pt = app.screenOf(lon, lat), at = new DOMMatrix(getComputedStyle(document.querySelector('.pick-cursor')!).transform);
          return { x: Math.round((pt.x - r.left - at.e) / 12), y: Math.round((pt.y - r.top - at.f) / 12) };
        }, [q.lon, q.lat]);
        for (let k = 0; k < Math.abs(steps.x); k++) await page.keyboard.press(steps.x < 0 ? 'ArrowLeft' : 'ArrowRight');
        for (let k = 0; k < Math.abs(steps.y); k++) await page.keyboard.press(steps.y < 0 ? 'ArrowUp' : 'ArrowDown');
        await page.keyboard.press('Enter');
      }
      await expect(quiz.locator('.qz-fb')).toContainText(/Correct/);
      await quiz.locator('[data-act=next]').click();
    }
    const lv = await page.evaluate(() => { const m = (window as any).__atlas.progress.mastery; return [m.shangyang.r, m.xuanzang.r]; });
    expect(lv).toEqual([2, 2]);
    await quiz.locator('header [data-ib=close]').first().click();
    await expect(path.locator('[data-act=path-review]')).toHaveCount(0);
    await expect(path.locator('[data-testid=path-mastery]')).toContainText('2 mastered');

    // the weekly report: today's answers, mastery, and a picture to send
    await path.locator('[data-act=report]').click();
    const report = page.locator('[data-testid=report]');
    await expect(report).toBeVisible();
    await expect(report.locator('[data-testid=report-mastery]')).toContainText('2 mastered');
    await expect(report.locator('.rp-answers b')).toHaveText('2');
    await shot(page, 'desktop-report');
    // (the listener is attached before the click; the map under the dialog is not redrawn, so the click is not queued
    // behind slow software-rendered frames — the bounds are generous for a loaded machine all the same)
    const [dl] = await Promise.all([
      page.waitForEvent('download', { timeout: 90_000 }),
      report.locator('[data-act=report-image]').click({ timeout: 90_000 }),
    ]);
    expect(dl.suggestedFilename()).toMatch(/^ages-report-\d{4}-\d{2}-\d{2}\.png$/);
    await expect(report.locator('.rp-msg')).toHaveText('Image saved.');
    await page.keyboard.press('Escape');
    await expect(report).toBeHidden();
    expect(errs).toEqual([]);
  });

  test('classroom: a chapter becomes a playlist, presents on the map with a clicker, and opens from its link', async ({ page, context }) => {
    const errs = watchErrors(page);
    await mockWikipedia(page);
    await openApp(page, 'y=600&lang=en');
    const path = page.locator('[data-testid=path]');
    if (!(await path.isVisible())) await page.locator('.b-path').click();
    await path.locator('.pl-head').nth(4).click();
    await path.locator('[data-act=chapter-present]').click();
    const dlg = page.locator('[data-testid=classroom]');
    await expect(dlg).toBeVisible();
    const keys = await page.evaluate(() => (window as any).__atlas.classroom.list.items.map((x: any) => x.id));
    expect(keys.length).toBeGreaterThan(3);
    await expect(dlg.locator('[data-testid=classroom-list] li')).toHaveCount(keys.length);
    // reorder: the second item moves up
    await dlg.locator('[data-testid=classroom-list] li').nth(1).locator('.cr-up').click();
    const order = await page.evaluate(() => (window as any).__atlas.classroom.list.items.map((x: any) => x.id));
    expect(order.slice(0, 2)).toEqual([keys[1], keys[0]]);

    // what the teacher opens in front of the class is not recorded as their own learning
    const learning = () => page.evaluate(() => { const p = (window as any).__atlas.progress; return JSON.stringify([p.mastery, p.days, [...p.watched], [...p.learned]]); });
    const before = await learning();
    await dlg.locator('[data-act=present]').click();
    const pr = page.locator('[data-testid=presenter]');
    const n = pr.locator('[data-testid=presenter-n]');
    await expect(pr).toBeVisible();
    await expect(page.locator('#app')).toHaveClass(/present-on/);
    await expect(page.locator('.panel')).toBeHidden();
    await expect(n).toHaveText(`1 / ${keys.length}`);
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.selected?.id)).toBe(order[0]);
    // a clicker sends Page Down / Page Up
    await page.keyboard.press('PageDown');
    await expect(n).toHaveText(`2 / ${keys.length}`);
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.selected?.id)).toBe(order[1]);
    await shot(page, 'desktop-present');
    await page.keyboard.press('PageUp');
    await expect(n).toHaveText(`1 / ${keys.length}`);
    // Home / End jump to the first and last items
    await page.keyboard.press('End');
    await expect(n).toHaveText(`${keys.length} / ${keys.length}`);
    await page.keyboard.press('Home');
    await expect(n).toHaveText(`1 / ${keys.length}`);
    // B blacks the screen out; B brings it back, another key brings it back and acts, a click brings it back
    const black = page.locator('[data-testid=presenter-black]');
    await page.keyboard.press('b');
    await expect(black).toBeVisible();
    await page.keyboard.press('b');
    await expect(black).toBeHidden();
    await page.keyboard.press('b');
    await expect(black).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(black).toBeHidden();
    await expect(n).toHaveText(`2 / ${keys.length}`);
    await page.keyboard.press('.');
    await expect(black).toBeVisible();
    await black.click();
    await expect(black).toBeHidden();
    await expect(pr).toBeVisible();
    await expect(page.locator('#app')).toHaveClass(/present-on/);
    // I opens the current event's card over the map, W its article; Esc folds the article, then closes the card
    const app = page.locator('#app');
    await page.keyboard.press('i');
    await expect(app).toHaveClass(/present-card/);
    await expect(page.locator('.card-main')).toBeVisible();
    expect(await page.evaluate(() => (window as any).__atlas.card.event?.id)).toBe(order[1]);
    await page.keyboard.press('Escape');
    await expect(app).not.toHaveClass(/present-card/);
    await expect(pr).toBeVisible();
    await page.keyboard.press('w');
    await expect(page.locator('.reader')).toBeVisible();
    await expect(page.locator('.reader')).toContainText('is a mock article used in tests.');
    await page.keyboard.press('Escape');
    await expect(page.locator('.reader')).toBeHidden();
    await expect(page.locator('.card-main')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(app).not.toHaveClass(/present-card/);
    await expect(app).toHaveClass(/present-on/);
    await expect(n).toHaveText(`2 / ${keys.length}`);
    expect(await page.evaluate(() => (window as any).__atlas.progress.paused)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(pr).toBeHidden();
    await expect(page.locator('#app')).not.toHaveClass(/present-on/);
    expect(await page.evaluate(() => (window as any).__atlas.progress.paused)).toBe(false);
    expect(await learning()).toBe(before);
    // opened again, the classroom goes on from the item the presentation stopped at
    await page.evaluate(() => (window as any).__atlas.classroom.toggle(true));
    await expect(dlg.locator('[data-act=present]')).toHaveText('Resume at item 2');
    await dlg.locator('[data-act=present]').click();
    await expect(n).toHaveText(`2 / ${keys.length}`);
    await page.keyboard.press('Escape');
    await expect(pr).toBeHidden();
    // clearing the list can be taken back
    await page.evaluate(() => (window as any).__atlas.classroom.toggle(true));
    await dlg.locator('[data-act=present-clear]').click();
    await expect(dlg.locator('[data-testid=classroom-list] li')).toHaveCount(0);
    await dlg.locator('[data-act=present-unclear]').click();
    await expect(dlg.locator('[data-testid=classroom-list] li')).toHaveCount(keys.length);
    expect(await page.evaluate(() => (window as any).__atlas.classroom.list.items.map((x: any) => x.id))).toEqual(order);
    await page.keyboard.press('Escape');
    await expect(dlg).toBeHidden();

    // an event card adds itself to the playlist
    await page.evaluate(() => { location.hash = 'e=qin_unify&lang=en'; });
    const add = page.locator('.card-show');
    await expect(add).toBeVisible();
    await add.click();
    await expect(add).toHaveClass(/on/);
    expect(await page.evaluate(() => (window as any).__atlas.classroom.list.items.some((x: any) => x.id === 'qin_unify'))).toBe(true);
    await add.click();
    expect(await page.evaluate(() => (window as any).__atlas.classroom.list.items.some((x: any) => x.id === 'qin_unify'))).toBe(false);
    // an episode adds itself too, and presents its question over its map
    await page.evaluate(() => { location.hash = 'ep=qin-unify&lang=en'; });
    const epAdd = page.locator('[data-testid=episode] .ep-show');
    await expect(epAdd).toBeVisible();
    await epAdd.click();
    await expect(epAdd).toHaveClass(/on/);
    const withEp = await page.evaluate(() => (window as any).__atlas.classroom.list.items.map((x: any) => `${x.k}.${x.id}`));
    expect(withEp.at(-1)).toBe('p.qin-unify');
    // the chapter made into a playlist again would drop the episode: the dialog asks, and Cancel keeps the list
    await page.locator('.b-path').click();
    if (!(await path.locator('[data-act=chapter-present]').isVisible())) await path.locator('.pl-head').nth(4).click();
    await path.locator('[data-act=chapter-present]').click();
    await expect(dlg.locator('[data-testid=classroom-chapter]')).toContainText('1 of your items');
    await dlg.locator('[data-act=present-chapter-no]').click();
    await expect(dlg.locator('[data-testid=classroom-chapter]')).toBeHidden();
    await expect(dlg.locator('[data-testid=classroom-list] li')).toHaveCount(withEp.length);
    await dlg.locator('[data-act=present]').click();
    await page.keyboard.press('End');
    await expect(pr.locator('.pr-t')).toHaveText('Qin conquers the six states');
    await expect(pr.locator('.pr-q')).toBeVisible();
    // I on an episode opens its reading over the map; Esc closes it and the presentation goes on
    await page.keyboard.press('i');
    await expect(page.locator('[data-testid=episode]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(app).not.toHaveClass(/present-card/);
    await expect(pr.locator('.pr-t')).toHaveText('Qin conquers the six states');
    await page.keyboard.press('Escape');
    await expect(pr).toBeHidden();
    // a lesson link followed with the classroom open: the dialog closes and the lesson is not left under it
    await page.evaluate(() => (window as any).__atlas.classroom.toggle(true));
    await expect(dlg).toBeVisible();
    await page.evaluate(() => { location.hash = 'lesson=ch5-1&lang=en'; });
    await expect(page.locator('[data-testid=lesson]')).toBeVisible();
    await expect(dlg).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-testid=lesson]')).toBeHidden();
    expect(errs).toEqual([]);

    // the shared link opens the same playlist for someone else
    const url = await page.evaluate(() => { const items = (window as any).__atlas.classroom.list.items; return `${location.origin}${location.pathname}?lowfx=1#show=${items.map((x: any) => `${x.k}.${x.id}`).join('~')}&st=Test&lang=en`; });
    const other = await context.newPage();
    await other.goto(url);
    await other.waitForFunction(() => !!(window as any).__atlas?.ready, null, { timeout: 180_000 });
    const dlg2 = other.locator('[data-testid=classroom]');
    await expect(dlg2).toBeVisible();
    await expect(dlg2.locator('[data-testid=classroom-title]')).toHaveValue('Test');
    await expect(dlg2.locator('[data-testid=classroom-list] li')).toHaveCount(withEp.length);
    await other.close();
  });

  test('keeps to the content security policy, keeps a shared playlist apart from the teacher’s own, and searches traditional characters and apostrophes', async ({ page }) => {
    const errs = watchErrors(page);
    // every CSP violation the page reports, and a playlist of the teacher's own already saved on the device
    await page.addInitScript(() => {
      const w = window as unknown as { __csp: string[] };
      w.__csp = [];
      document.addEventListener('securitypolicyviolation', e => w.__csp.push(`${e.violatedDirective} ${e.blockedURI}`));
      try { if (!localStorage.getItem('ages:playlist')) localStorage.setItem('ages:playlist', JSON.stringify({ title: 'Mine', items: [{ k: 'e', id: 'zhenghe' }, { k: 'e', id: 'keju' }] })); } catch { /* about:blank */ }
    });
    const csp = () => page.evaluate(() => (window as unknown as { __csp: string[] }).__csp);
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('ages:playlist') ?? 'null'));
    await mockWikipedia(page);
    await openApp(page, 'y=-225&lang=zh');
    expect(await csp()).toEqual([]);

    // (a) an episode, an event card and the Wikipedia reader load nothing the policy forbids
    await page.locator('.b-annals').click();
    const ep = page.locator('[data-testid=episode]');
    const item = page.locator('.an-era[data-era=zhanguo] .an-ep[data-ep=qin-unify]');
    await item.scrollIntoViewIfNeeded();
    await item.click();
    await expect(ep).toBeVisible();
    await expect(ep.locator('.ep-title')).toHaveText('秦灭六国');
    await page.evaluate(() => { location.hash = 'e=zhenghe&lang=zh'; });
    const card = page.locator('.card');
    await expect(card).toBeVisible();
    await expect.poll(async () => (await state(page)).event).toBe('zhenghe');
    await card.locator('[data-act=wiki]').click();
    const reader = page.locator('.reader');
    await expect(reader).toBeVisible();
    await expect(reader).toContainText(/是一个用于测试的条目|is a mock article used in tests/);
    expect(await csp()).toEqual([]);

    // (b) a shared playlist pasted into the open tab: shown in the dialog, the teacher's own list left as it was
    await page.evaluate(() => { location.hash = 'show=e.qin_unify~e.opium_war~e.shiji&st=Shared&lang=zh'; });
    const dlg = page.locator('[data-testid=classroom]');
    await expect(dlg).toBeVisible();
    await expect(dlg.locator('[data-testid=classroom-shared]')).toBeVisible();
    await expect(dlg.locator('[data-testid=classroom-title]')).toHaveValue('Shared');
    await expect(dlg.locator('[data-testid=classroom-list] li')).toHaveCount(3);
    expect(await saved()).toEqual({ title: 'Mine', items: [{ k: 'e', id: 'zhenghe' }, { k: 'e', id: 'keju' }] });
    // 保存为我的列表 makes it the teacher's own — after asking, since 郑和 and 科举 of the teacher's would be lost
    await dlg.getByRole('button', { name: '保存为我的列表' }).click();
    await expect(dlg.locator('[data-testid=classroom-shared]')).toContainText('2 项');
    expect(await saved()).toEqual({ title: 'Mine', items: [{ k: 'e', id: 'zhenghe' }, { k: 'e', id: 'keju' }] });
    await dlg.getByRole('button', { name: '替换我的列表' }).click();
    await expect(dlg.locator('[data-testid=classroom-shared]')).toBeHidden();
    await expect(dlg.locator('[data-testid=classroom-list] li')).toHaveCount(3);
    expect(await saved()).toEqual({ title: 'Shared', items: [{ k: 'e', id: 'qin_unify' }, { k: 'e', id: 'opium_war' }, { k: 'e', id: 'shiji' }] });
    await page.keyboard.press('Escape');
    await expect(dlg).toBeHidden();

    // (c) search: traditional 漢朝 finds both Han eras; Xi'an finds the city first
    const q = page.locator('.search .q');
    const hits = () => page.locator('.search .hits li').evaluateAll(els => els.map(li => `${li.querySelector('.ty')?.className.replace(/.*\bty-(\w+).*/, '$1')}:${li.querySelector('.lb')?.firstChild?.textContent}`));
    await q.fill('漢朝');
    await expect.poll(async () => (await hits()).slice(0, 2).sort()).toEqual(['era:东汉', 'era:西汉']);
    await q.fill("Xi'an");
    // the city first, ahead of the 西安事变 that starts with its name and of people named Xiang/Xian
    await expect.poll(async () => (await hits())[0]).toBe('place:西安');
    // new-era events by their everyday names
    await q.fill('十八大');
    await expect.poll(async () => (await hits())[0]).toBe('event:中共十八大');
    await q.fill('港珠澳');
    await expect.poll(async () => (await hits())[0]).toBe('event:港珠澳大桥通车');
    expect(await csp()).toEqual([]);
    expect(errs).toEqual([]);
  });

  test('journeys play as 3D stories; places and people open their own cards', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=1085&lang=zh');
    await expect(page.locator('.tl-ruler')).toHaveText('宋神宗 · 元丰八年');
    await page.locator('.b-hub').click();
    await page.locator('.hub-tabs [data-tab=journeys]').click();
    await expect(page.locator('.journeys .jn')).toHaveCount(JOURNEYS.length);
    await page.locator('[data-journey=sushi]').click();
    await expect(page.locator('.caption')).toBeVisible();
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.player.state)).toBe('playing');
    // the address bar shares the journey while it plays, and returns to the year when it is stopped
    await expect.poll(() => page.evaluate(() => location.hash)).toBe('#j=sushi&lang=zh');
    await page.locator('.caption [aria-label=停止]').click();
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.player.state)).toBe('idle');
    await expect.poll(() => page.evaluate(() => location.hash)).toMatch(/^#y=-?\d+&lang=zh$/);

    await page.locator('.search .q').fill('汴梁');
    await page.locator('.hits li', { hasText: '开封' }).first().click();
    const card = page.locator('.card');
    await expect(card.locator('h2')).toHaveText('东京（汴梁）');
    await expect(card).toContainText('历代名称');
    await expect(card).toContainText(/今 (河南)?开封/);

    await page.locator('.search .q').fill('苏东坡');
    await page.locator('.hits li', { hasText: '苏轼' }).first().click();
    await expect(card.locator('h2')).toHaveText('苏轼');
    await expect(card.locator('[data-act=journey]')).toBeVisible();

    // the dynasty's buildings, customs and foods stand on the map with their own cards
    await page.evaluate(() => { location.hash = 'life=dayanta&lang=zh'; });
    await expect(card.locator('h2')).toHaveText('大雁塔');
    await expect(card.locator('.type-chip')).toHaveText('建筑');
    await card.locator('.life-chip', { hasText: '胡饼' }).click();
    await expect(card.locator('h2')).toHaveText('胡饼');
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.selKey)).toBe('life:hubing');

    // models carry no name plates: hovering one grows it and shows the map tooltip, a click opens its card
    await page.keyboard.press('Escape');
    await expect(card).toBeHidden();
    // (still, and the year's models fully risen: a model caught mid-rise is shorter than its pick point)
    await settleMap(page, 60_000);
    const tip = page.locator('.maptip');
    let free: { key: string; title: string; x: number; y: number } | undefined;
    await expect.poll(async () => {
      const pts = (await markPoints(page)).filter(m => m.key.startsWith('life:') && m.x > 80 && m.x < 1050 && m.y > 120 && m.y < 620);
      const onCanvas = await page.evaluate(ps => ps.map(m => document.elementFromPoint(m.x, m.y)?.tagName === 'CANVAS'), pts);
      for (const [i, m] of pts.entries()) {
        if (!onCanvas[i] || pts.some(o => o !== m && Math.hypot(o.x - m.x, o.y - m.y) < 50)) continue;
        await page.mouse.move(m.x - 60, m.y);
        await page.mouse.move(m.x, m.y, { steps: 5 });
        // the map picks what is under the pointer on the next animation frame
        await nextFrames(page, 2);
        if (await tip.isVisible() && (await tip.locator('b').textContent()) === m.title) { free = m; return true; }
      }
      return false;
    }, { timeout: 60_000 }).toBe(true);
    await page.mouse.click(free!.x, free!.y);
    await expect(card.locator('h2')).toHaveText(free!.title);
    await expect(tip).toBeHidden();
    // event pins are kind badges: hovering one shows its title in the same tooltip (card closed, a year full of events)
    await page.keyboard.press('Escape');
    await expect(card).toBeHidden();
    // (a year whose pins are not all stood in for by their models)
    const freePins = () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.labels .pin[data-id][aria-pressed=false]')].filter(el => {
      const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 3;
      return r.width > 0 && document.elementFromPoint(x, y)?.closest('.pin') === el;
    }).map(el => {
      const r = el.getBoundingClientRect();
      return { label: el.getAttribute('aria-label'), x: r.left + r.width / 2, y: r.top + r.height / 3 };
    }));
    for (const y of [-260, -279, -300, -330, -350]) {
      await page.evaluate(v => { location.hash = `y=${v}&lang=zh`; }, y);
      await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.year)).toBe(y);
      await setMapPose(page, { lon: 113, lat: 35, dist: 26, tilt: 0.6 });
      await settleMap(page);
      // (a few seconds for the year's labels to lay out, rather than one fixed pause that a loaded machine may not draw in)
      if (await expect.poll(async () => (await freePins()).length, { timeout: 3000 }).toBeGreaterThan(0).then(() => true, () => false)) break;
    }
    await expect.poll(async () => {
      // any free pin will do (one may sit under a model's hover area); the pointer moves onto the point checked above
      for (const pin of await freePins()) {
        await page.mouse.move(pin.x - 40, pin.y);
        await page.mouse.move(pin.x, pin.y, { steps: 3 });
        await nextFrames(page, 2);
        if (await tip.isVisible() && (await tip.locator('b').textContent()) === pin.label) return true;
      }
      return false;
    }, { timeout: 30_000 }).toBe(true);
    // the tooltip never rides along with a moving map: any camera motion clears the hover
    const cameraX = await page.evaluate(() => (window as any).__atlas.atlas.view.camera.position.x as number);
    await page.evaluate(() => { const v = (window as any).__atlas.atlas.view; v.camera.position.x += 0.5; v.controls.target.x += 0.5; });
    await expect.poll(() => page.evaluate(x => Math.abs((window as any).__atlas.atlas.view.camera.position.x - x), cameraX)).toBeGreaterThan(0.1);
    await expect(tip).toBeHidden();
    expect(errs).toEqual([]);

    // a journey with sea legs (郑和: 刘家港 → 长乐 by sea) sails through one cleanly: the sea runs are recorded as they
    // start and finish (fx.route is wrapped), and the story runs faster than real time
    await page.evaluate(() => {
      const w = window as any, fx = w.__atlas.atlas.fx, route = fx.route.bind(fx);
      w.__sea = { kinds: [], done: 0 };
      fx.route = (o: { sea?: boolean; model?: { kind: string; mount?: string } }, layer?: unknown) => {
        const p = route(o, layer);
        if (o.sea) { w.__sea.kinds.push(`${o.model?.kind}:${o.model?.mount ?? ''}`); p.then(() => w.__sea.done++); }
        return p;
      };
    });
    await page.evaluate(() => { location.hash = 'j=zhenghe&lang=zh'; });
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.player.state)).toBe('playing');
    await page.evaluate(() => { (window as any).__atlas.player.speed = 3; });
    await expect.poll(() => page.evaluate(() => (window as any).__sea.done), { timeout: 120_000 }).toBeGreaterThan(0);
    // (on the water in a vessel, never on a land mount: 郑和's figure keeps his boat)
    expect(await page.evaluate(() => (window as any).__sea.kinds[0])).toBe('traveller:boat');
    expect(await page.evaluate(() => (window as any).__atlas.player.state)).toBe('playing');
    await page.locator('.caption [aria-label=停止]').click();
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.player.state)).toBe('idle');
    expect(errs).toEqual([]);
  });

  test('location icons match compact markers and highlight only their rings', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=700&lang=en');
    await page.evaluate(() => {
      const a = (window as unknown as { __atlas: { atlas: { setLayer(k: 'models', on: boolean): void } } }).__atlas.atlas;
      a.setLayer('models', false);
    });
    // close enough that event pins win room among the place and polity names
    await setMapPose(page, { lon: 112, lat: 34.5, dist: 22, tilt: 0.8 });
    const capital = page.locator('.place.cap.on').first();
    await expect(capital.locator('.b')).toBeVisible();
    const offset = await capital.locator('.b').evaluate(el => {
      type Vector3 = import('three').Vector3;
      const a = (window as unknown as { __atlas: { atlas: {
        places: Map<string, { label: { pos: Vector3 } }>;
        view: { canvas: HTMLCanvasElement; project(v: Vector3): Vector3 };
      } } }).__atlas.atlas;
      const id = el.closest<HTMLElement>('.place')!.dataset.place!;
      const p = a.view.project(a.places.get(id)!.label.pos), r = el.getBoundingClientRect();
      const canvas = a.view.canvas.getBoundingClientRect();
      return Math.hypot(r.x + r.width / 2 - p.x - canvas.x, r.y + r.height / 2 - p.y - canvas.y);
    });
    expect(offset).toBeLessThan(1);
    const placeId = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.place.on:not(.cap):not(.t3)')].find(el => {
        const r = el.querySelector('.b')!.getBoundingClientRect();
        return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('.place') === el;
      })?.dataset.place);
    expect(placeId).toBeTruthy();
    const place = page.locator(`.place[data-place="${placeId}"]`);
    const pin = page.locator('.pin.on:not(.model-hit)').first();
    for (const button of [capital, pin, place]) {
      const icon = button.locator('.b');
      const normal = await icon.evaluate(el => {
        const s = getComputedStyle(el), r = el.getBoundingClientRect();
        return { width: r.width, height: r.height, background: s.backgroundImage, shadow: s.boxShadow };
      });
      expect(normal.width).toBeCloseTo(22, 2);
      expect(normal.height).toBeCloseTo(22, 2);
      await button.focus();
      if (button === place) await button.hover();
      await expect(button).toHaveCSS('text-decoration-line', 'none');
      await expect(icon).toHaveCSS('transform', 'none');
      await expect(icon).toHaveCSS('background-image', normal.background);
      await expect.poll(() => icon.evaluate(el => getComputedStyle(el).boxShadow)).not.toBe(normal.shadow);
      // hover and focus change the ring only, never the icon's size
      for (const size of await icon.evaluate(el => [el.getBoundingClientRect().width, el.getBoundingClientRect().height])) {
        expect(size).toBeCloseTo(normal.width, 2);
      }
      await expect(page.getByRole('tooltip')).toBeVisible();
    }
    await page.keyboard.press('Enter');
    await expect(place).toHaveAttribute('aria-pressed', 'true');
    await expect(place.locator('.b')).toHaveCSS('border-color', 'rgb(200, 55, 45)');
    await expect.poll(() => page.evaluate(() => {
      const a = (window as unknown as { __atlas: { atlas: { hoverHalo: { obj: { visible: boolean } }; selHalo: { obj: { visible: boolean } } } } }).__atlas.atlas;
      return a.hoverHalo.obj.visible || a.selHalo.obj.visible;
    })).toBe(false);
    await page.keyboard.press('Escape');
    await switchLang(page);
    for (const dist of [48, 14]) {
      await setMapPose(page, { lon: 110, lat: 34, dist, tilt: 0.8 });
      const sizes = await page.locator('.place.on:not(.modeled) .b, .pin.on:not(.model-hit) .b').evaluateAll(els =>
        [...new Set(els.map(el => { const r = el.getBoundingClientRect(); return `${r.width.toFixed(2)}x${r.height.toFixed(2)}`; }))]);
      // two icon sizes: lesser places (tier 3) get the small one
      expect(sizes.every(s => s === '22.00x22.00' || s === '17.00x17.00')).toBe(true);
      // a hierarchy by rank, always opaque, with a paper halo on the light map styles
      const text = await page.locator('.place.on').evaluateAll(els => els.map(el => {
        const s = getComputedStyle(el);
        return { rank: el.classList.contains('cap') ? 0 : el.classList.contains('t3') ? 3 : el.classList.contains('t2') ? 2 : 1, size: parseFloat(s.fontSize), weight: s.fontWeight, shadow: s.textShadow, opacity: s.opacity };
      }));
      expect(text.length).toBeGreaterThan(0);
      for (const t of text) {
        expect(t.opacity).toBe('1');
        expect(t.weight).toBe(t.rank === 0 ? '700' : t.rank === 3 ? '500' : '600');
        expect(t.shadow).not.toBe('none');
      }
      const size = (r: number) => text.find(t => t.rank === r)?.size;
      if (size(0) && size(1)) expect(size(0)!).toBeGreaterThan(size(1)!);
      if (size(1) && size(3)) expect(size(1)!).toBeGreaterThan(size(3)!);
    }
    await capital.focus();
    await expect(page.getByRole('tooltip')).toBeVisible();
    await expect(capital).toHaveCSS('text-decoration-line', 'none');
    await expect(capital.locator('.b')).toHaveCSS('border-color', 'rgb(34, 195, 230)');
    await page.screenshot({ path: test.info().outputPath('uniform-location-icons.png') });
    expect(errs).toEqual([]);
  });

  test('unifies place names, models and compact markers without overlapping map content', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=700&lang=zh');
    const loading = await page.evaluate(async () => {
      type Object3D = import('three').Object3D;
      const { fx } = (window as unknown as { __atlas: { atlas: { fx: {
        root: Object3D;
        spawn(o: { lon: number; lat: number; model: { kind: 'flag'; color: string }; ring: string }, layer: 'event'): Promise<Object3D | null>;
        showLayer(layer: 'event', on: boolean): void;
        clear(layer: 'event'): void;
      } } } }).__atlas.atlas;
      const pending = fx.spawn({ lon: 117.1, lat: 36.25, model: { kind: 'flag', color: '#123456' }, ring: '#7d5a32' }, 'event');
      const group = fx.root.children.at(-1)!;
      const visibleMeshes = () => {
        let n = 0;
        group.traverseVisible(o => { if (o.type === 'Mesh') n++; });
        return n;
      };
      const initial = visibleMeshes();
      // Changing layers before the model arrives must not expose its empty base ring.
      fx.showLayer('event', false);
      fx.showLayer('event', true);
      const toggled = visibleMeshes();
      const loaded = !!(await pending);
      fx.clear('event');
      return { initial, toggled, loaded };
    });
    expect(loading).toEqual({ initial: 0, toggled: 0, loaded: true });
    await setMapPose(page, { lon: 117.1, lat: 36.25, dist: 20, tilt: 0.75 });
    const name = page.locator('.place[data-place=taishan]');
    const model = page.locator('.model-hit[data-key="place:taishan"]');
    const tip = page.getByRole('tooltip');
    const card = page.locator('.card');
    await expect(name).toBeVisible();
    await expect(name).toHaveClass(/modeled/);
    await name.hover();
    await expect(tip.locator('b')).toHaveText('泰山');
    // Visual captures include the end of the 700 ms model-rise animation.
    await settleMap(page);
    await page.screenshot({ path: test.info().outputPath('unified-place-hover.png') });
    await name.focus();
    await page.keyboard.press('Enter');
    await expect(card.locator('h2')).toHaveText('泰山');
    await expect(card).toContainText('唐玄宗');
    await expect(name).toHaveAttribute('aria-pressed', 'true');
    await expect(tip).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(card).toBeHidden();
    // The model's keyboard target and the geographical name have the same tooltip and destination.
    await model.focus();
    await expect(tip.locator('b')).toHaveText('泰山');
    await page.keyboard.press('Enter');
    await expect(card.locator('h2')).toHaveText('泰山');
    await page.keyboard.press('Escape');

    await switchLang(page);
    await expect(name).toHaveText('Mount Tai');
    // The longer translated name may step aside, leaving the model as this object's keyboard target.
    await expect(model).toBeVisible();
    await model.focus();
    await expect(tip.locator('b')).toHaveText('Mount Tai');
    await model.evaluate(el => el.blur());

    for (const dist of [48, 30, 14]) {
      await setMapPose(page, { lon: 110, lat: 34, dist, tilt: 0.8 });
      await expect.poll(async () => (await state(page)).pose.dist).toBeCloseTo(dist, 0);
      await expect(page.locator('.model-hit.on').first()).toBeVisible();
      // (models risen and hit areas laid out for this distance before measuring them)
      await settleMap(page);
      const overlaps = await page.evaluate(() => {
        const models = [...document.querySelectorAll<HTMLElement>('.model-hit.on')];
        const labels = [...document.querySelectorAll<HTMLElement>('.labels > .on:not(.model-hit)')];
        const hits: string[] = [];
        type Object3D = import('three').Object3D;
        type Vector3 = import('three').Vector3;
        const a = (window as unknown as { __atlas: { atlas: {
          marks: { key: string; g: Object3D; label: { el: HTMLElement } }[];
          view: { canvas: HTMLCanvasElement; project(v: Vector3, out: Vector3): Vector3 };
        } } }).__atlas.atlas;
        const canvas = a.view.canvas.getBoundingClientRect();
        // Verify the reserved rectangles contain real mesh geometry, not just the old radius metadata.
        for (const m of a.marks.filter(m => m.g.parent && m.g.visible)) {
          const rect = m.label.el.getBoundingClientRect(), point = m.g.position.clone();
          m.g.traverseVisible(o => {
            if (o.type !== 'Mesh') return;
            const mesh = o as import('three').Mesh;
            if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
            const box = mesh.geometry.boundingBox!;
            for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
              point.set(x, y, z).applyMatrix4(mesh.matrixWorld);
              a.view.project(point, point);
              if (point.x + canvas.left < rect.left - 1 || point.x + canvas.left > rect.right + 1 ||
                  point.y + canvas.top < rect.top - 1 || point.y + canvas.top > rect.bottom + 1) hits.push(`${m.key}: uncovered geometry`);
            }
          });
        }
        for (const [i, a] of models.entries()) {
          const x = a.getBoundingClientRect();
          for (const b of [...models.slice(i + 1), ...labels]) {
            const owner = b.dataset.key ?? (b.dataset.place ? `place:${b.dataset.place}` : '');
            if (owner && owner === a.dataset.key) continue;
            const y = b.getBoundingClientRect();
            if (x.left < y.right && x.right > y.left && x.top < y.bottom && x.bottom > y.top) {
              hits.push(`${a.dataset.key} / ${owner || b.textContent}`);
            }
          }
        }
        return [...new Set(hits)];
      });
      expect(overlaps, `distance ${dist}`).toEqual([]);
      await page.screenshot({ path: test.info().outputPath(`unified-map-${dist}.png`) });
    }
    // close in, where event pins have room among the names
    await setMapPose(page, { lon: 112, lat: 34.5, dist: 22, tilt: 0.8 });
    const compact = page.locator('.pin.on:not(.model-hit)').first();
    await expect(compact).toBeVisible();
    const key = (await compact.getAttribute('data-key'))!;
    const title = (await compact.getAttribute('aria-label'))!;
    await compact.focus();
    await expect(tip.locator('b')).toHaveText(title);
    await page.keyboard.press('Enter');
    await expect(card).toBeVisible();
    const selected = page.locator(`.pin[data-key="${key}"][aria-pressed=true].on`);
    await expect(selected).toHaveCount(1);
    await setMapPose(page, { lon: 110, lat: 34, dist: 90, tilt: 0.8 });
    await expect(selected).toHaveCount(1);
    expect(errs).toEqual([]);
  });

  test('learning path: opens on arrival, previews a chapter and starts its lesson', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'lang=en');
    const path = page.locator('[data-testid=path]');
    // a first visit with no linked subject starts on the learning path
    await expect(path).toBeVisible();
    await expect(path.locator('.pl')).toHaveCount(10);
    await expect(path.locator('[data-act=path-start]')).toContainText('Start with chapter 1');
    await expect(page.locator('.b-path')).toHaveClass(/\bon\b/);
    await expect(page.locator('.b-path .lbl-t')).toHaveText('Textbook');
    // opening a chapter moves the map to its time and lists its events and lessons
    await path.locator('[data-chapter=sui-tang]').click();
    await expect.poll(() => state(page).then(s => s.year)).toBe(589);
    const ch = path.locator('.pl.open');
    await expect(ch.locator('.pl-key')).toHaveCount(CHAPTER.get('sui-tang')!.keys.length);
    await expect(ch.locator('.pl-key em').first()).not.toBeEmpty();
    await expect(ch.locator('.pl-here')).toBeVisible();
    await expect(ch.locator('[data-act=chapter-watch]')).toContainText('Watch the opening story');
    // the chapter check: five questions from the chapter's years; closing it returns to the path
    await ch.locator('[data-act=chapter-check]').click();
    await expect(page.locator('.quiz header h2')).toContainText('Chapter 5 check');
    await expect(page.locator('.quiz .qz-n')).toHaveText('1/5');
    await page.keyboard.press('Escape');
    await expect(path).toBeVisible();
    // the annals start with every entry and can keep to the key events
    await expect(page.locator('.annals')).toHaveClass(/\bdetail\b/);
    await page.locator('.tl-detail').click();
    await expect(page.locator('.annals')).not.toHaveClass(/\bdetail\b/);
    await page.locator('.tl-detail').click();
    // an event opens its card over the path; closing it returns to the path
    await ch.locator('.pl-key[data-ev=grand_canal]').click();
    await expect.poll(() => state(page).then(s => s.event)).toBe('grand_canal');
    await expect(page.locator('[data-testid=card-why]')).toContainText('Why it matters');
    await page.keyboard.press('Escape');
    await expect(path).toBeVisible();
    // a lesson runs over the path and leaves the path underneath
    await path.locator('.pl.open [data-lesson=ch5-1]').click();
    await expect(page.locator('[data-testid=lesson]')).toBeVisible();
    await expect(page).toHaveURL(/#lesson=ch5-1/);
    await page.keyboard.press('Escape');
    await expect(path).toBeVisible();
    await expect(path.locator('[data-act=path-resume]')).toBeVisible();
    // closing the path is remembered for the next visit
    await page.keyboard.press('Escape');
    await expect(path).toBeHidden();
    await page.reload();
    await expect.poll(() => page.evaluate(() => !!(window as any).__atlas?.ready), { timeout: 120_000 }).toBe(true);
    await expect(path).toBeHidden();
    await page.locator('.b-path').click();
    await expect(path).toBeVisible();
    expect(errs).toEqual([]);
  });

  test('learning focus: a chapter numbers its events, zooms the timeline and steers the card; a lesson quiets the map', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'lang=en');
    const path = page.locator('[data-testid=path]');
    await path.locator('[data-chapter=sui-tang]').click();
    await expect.poll(() => state(page).then(s => (s as any).focus?.mode)).toBe('chapter');
    // the events to know are numbered on the map, as in the list
    const keys = CHAPTER.get('sui-tang')!.keys, canal = keys.indexOf('grand_canal');
    await expect(page.locator('.pin.fk')).toHaveCount(keys.length);
    await expect(page.locator('#stage')).toHaveClass(/\bfocusing\b/);
    await expect(path.locator('.pl.open .pl-kn').first()).toHaveText('1');
    // the chapter is marked beside the dynasty ruler; the "now" names the dynasty
    await expect(page.locator('.tl-ch[data-tl-chapter=sui-tang]')).toHaveClass(/\bcur\b/);
    await expect(page.locator('.tl-era')).toHaveText('Sui dynasty');
    // an event card opened from the chapter steps through the chapter's events
    await path.locator('.pl.open .pl-key[data-ev=grand_canal]').click();
    await expect(page.locator('[data-testid=card-track]')).toHaveText(`Chapter 5 · ${canal + 1}/${keys.length}`);
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => state(page).then(s => s.event)).toBe(keys[canal + 1]);
    await page.keyboard.press('Escape');
    // a lesson: "chapter 5 · lesson 1", the dynasty's figures step aside, a quick recall after three steps
    await path.locator('.pl.open [data-lesson=ch5-1]').click();
    const ls = page.locator('[data-testid=lesson]');
    await expect(ls.locator('.ls-k')).toHaveText('Chapter 5 · lesson 1');
    await expect.poll(() => state(page).then(s => (s as any).focus?.mode)).toBe('lesson');
    await expect(page.locator('#stage')).toHaveClass(/\bfocus-quiet\b/);
    for (let i = 0; i < 3; i++) await ls.locator('[data-act=next]').click();
    await expect(ls.locator('[data-testid=lesson-recall]')).toBeVisible();
    await ls.locator('.ls-opt').first().click();
    await expect(ls.locator('.ls-res')).toBeVisible();
    await ls.locator('[data-act=next]').click();
    await expect(ls.locator('.ls-n')).toContainText('4 /');
    await page.keyboard.press('Escape');
    await expect(path).toBeVisible();
    // This period leads with the chapter and can open it on the path
    await page.locator('.b-details').click();
    await expect(page.locator('[data-testid=period-learn]')).toContainText('Learning path · chapter 5');
    await page.locator('[data-act=period-learn]').click();
    await expect(path.locator('.pl.open [data-chapter=sui-tang]')).toBeVisible();
    // the chapter numbers beside the ruler open a chapter on the path
    await page.locator('.b-annals').click();
    await expect(path).toBeHidden();
    await page.locator('.tl-ch[data-tl-chapter=song-yuan]').click();
    await expect(path.locator('.pl.open [data-chapter=song-yuan]')).toBeVisible();
    await expect.poll(() => state(page).then(s => s.year)).toBe(960);
    // a chapter lists its episodes first; one opens to read
    const ep = path.locator('.pl.open .pl-ep[data-ep=song-founding]');
    await expect(ep).toBeVisible();
    await ep.click();
    await expect(page.locator('[data-testid=episode] .ep-title')).toBeVisible();
    // 专题: themes, journeys and trails; a theme opens to its episodes across the eras
    await page.locator('.b-hub').click();
    await expect(page.locator('.hub-tabs [data-tab]')).toHaveCount(3);
    await page.locator('.hub-tabs [data-tab=themes]').click();
    await page.locator('[data-testid=hub-themes] [data-theme=frontier]').click();
    await page.locator('[data-testid=hub-themes] .th-ep[data-ep=tang-ethnic]').click();
    await expect(page.locator('[data-testid=episode] .ep-title')).toHaveText('The Tang and its neighbouring peoples');
    // a person's card names the episodes they appear in
    await page.locator('[data-testid=episode] .ep-who').first().click();
    await expect(page.locator('.card [data-testid=card-eps] [data-ep=tang-ethnic]')).toBeVisible();
    expect(errs).toEqual([]);
  });

  test('course picker lists each unit with its lesson and unit test', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=1950&lang=zh');
    await practice(page, 'path-course');
    const course = page.locator('.course');
    await expect(course).toBeVisible();
    await expect(course.locator('.tabs button')).toHaveCount(5);
    await course.locator('.tabs [data-book=g8a]').click();
    const units = course.locator('.unit');
    await expect.poll(() => units.count()).toBeGreaterThan(3);
    await expect(units.first().locator('.u-ls')).toHaveCount(1);
    await expect(units.first().locator('.u-test')).toHaveCount(1);
    await shot(page, 'desktop-learn');
    await page.keyboard.press('Escape');
    await expect(course).toBeHidden();
    expect(errs).toEqual([]);
  });

  test('history course runs a lesson through its check to a score', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'lang=zh');
    await practice(page, 'path-course');
    await page.locator('.course .tabs [data-book=g7a]').click();
    await page.locator('.course .u-ls[data-lesson="g7a-3"]').click();
    await expect(page.locator('.course')).toBeHidden();
    const ls = page.locator('[data-testid=lesson]');
    await expect(ls).toBeVisible();
    // the lesson scene: the lesson runs in the column, under its tabs
    await ls.evaluate(el => Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished)));
    const lb = (await ls.boundingBox())!;
    const col = (await page.locator('.app-col').boundingBox())!;
    const tabs = (await page.locator('.col-tabs').boundingBox())!;
    expect(lb.x).toBeGreaterThanOrEqual(col.x - 1);
    expect(lb.x + lb.width).toBeLessThanOrEqual(col.x + col.width + 1);
    expect(lb.y).toBeGreaterThanOrEqual(tabs.y + tabs.height - 1);
    expect(lb.y + lb.height).toBeLessThanOrEqual(col.y + col.height + 1);
    await expect(page).toHaveURL(/#lesson=g7a-3/);
    const g7a3 = LESSON.get('g7a-3')!;
    await expect(ls.locator('.ls-n')).toHaveText(`1 / ${g7a3.steps.length}`);
    await page.keyboard.press('ArrowRight');
    await expect(ls.locator('.ls-n')).toHaveText(`2 / ${g7a3.steps.length}`);
    await shot(page, 'desktop-lesson');
    // through the steps (a quick recall every three steps is skipped) to the check
    while (await ls.locator('.ls-h, [data-testid=lesson-recall]').count()) await ls.locator('[data-act=next]').click();
    for (let i = 0; i < g7a3.checks.length; i++) {
      await expect(ls.locator('.ls-q')).toBeVisible();
      if (await ls.locator('[data-act=check]').count()) {
        const opts = ls.locator('.ls-opts .ls-opt:not([disabled])');
        while (await opts.count()) await opts.first().click();
        await ls.locator('[data-act=check]').click();
      } else if (await ls.locator('.ls-opts .ls-opt').count()) {
        await ls.locator('.ls-opt').first().click();
      } else {
        await page.mouse.click(400, 400);
      }
      await expect(ls.locator('.ls-res')).toBeVisible();
      await ls.locator('[data-act=next]').click();
    }
    await expect(ls.locator('.ls-score b')).toHaveText(new RegExp(`^\\d+/${g7a3.checks.length}$`));
    await expect(ls.locator('.ls-keys li')).toHaveCount(g7a3.keys.length);
    await ls.locator('[data-act=back], [data-act=next-lesson]').first().click();
    expect(errs).toEqual([]);
  });

  test('lesson deep link opens the lesson in English', async ({ page }) => {
    await openApp(page, 'lesson=hs1-1&lang=en');
    const ls = page.locator('[data-testid=lesson]');
    await expect(ls).toBeVisible();
    await expect(ls.locator('.ls-k')).toContainText('Unit 1');
    await page.keyboard.press('Escape');
    await expect(ls).toBeHidden();
  });

  test('episodes: an era lists its episodes; reading one keeps the camera still, marks its events and changes the map', async ({ page }) => {
    await openApp(page, 'y=-225&lang=zh');
    await page.locator('.b-annals').click();
    const ep = page.locator('[data-testid=episode]');
    const item = page.locator('.an-era[data-era=zhanguo] .an-ep[data-ep=qin-unify]');
    await item.scrollIntoViewIfNeeded();
    await item.click();
    await expect(ep).toBeVisible();
    await expect(ep.locator('.ep-title')).toHaveText('秦灭六国');
    await expect(page.locator('.b-annals')).toHaveClass(/\bon\b/);
    expect(await page.evaluate(() => location.hash)).toContain('ep=qin-unify');
    // the first map: the seven states; the first paragraph's first event is marked
    await expect.poll(() => state(page).then(s => s.year)).toBe(-230);
    await expect(ep.locator('.ep-map.on')).toContainText('前230');
    await expect(ep.locator('.ep-p.cur')).toHaveCount(1);
    await expect.poll(() => state(page).then(s => s.focus?.mode)).toBe('episode');
    await expect.poll(() => state(page).then(s => s.focus?.current)).toBe('shangyang');
    // (the one flight of the opening lands first)
    await expect.poll(() => page.evaluate(() => (window as any).__atlas.atlas.view.flying), { timeout: 20_000 }).toBe(false);
    const pose = await page.evaluate(() => (window as any).__atlas.atlas.view.pose());
    // reading on: the paragraph that says 221 BCE turns the map; the camera has not moved
    await ep.locator('.ep-body').evaluate(el => { el.scrollTop = el.scrollHeight; });
    await expect.poll(() => state(page).then(s => s.year)).toBe(-221);
    await expect(ep.locator('.ep-map.on')).toContainText('前221');
    // (long enough for a glide to have started, and some frames drawn even on a loaded machine)
    await page.waitForTimeout(1500);
    await nextFrames(page, 3);
    expect(await page.evaluate(() => (window as any).__atlas.atlas.view.flying)).toBe(false);
    const after = await page.evaluate(() => (window as any).__atlas.atlas.view.pose());
    expect(Math.abs(after.lon - pose.lon) + Math.abs(after.lat - pose.lat)).toBeLessThan(0.01);
    // a link marks its event; again opens its card, closing it returns to the episode
    const ref = ep.locator('.ep-ref[data-ev=changping]');
    await ref.scrollIntoViewIfNeeded();
    await ref.click();
    await expect.poll(() => state(page).then(s => s.focus?.current)).toBe('changping');
    await ref.click();
    await expect(page.locator('.card')).toBeVisible();
    // the card names the episode that tells the event
    await expect(page.locator('[data-testid=card-eps] [data-ep=qin-unify]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(ep).toBeVisible();
    expect(await page.evaluate(() => location.hash)).toContain('ep=qin-unify');
    // the browser's Back from a card over the episode keeps the episode in the address
    await ep.locator('.ep-ev[data-ev=dujiangyan]').click();
    await expect(page.locator('.card')).toBeVisible();
    await page.goBack();
    await expect(page.locator('.card')).toBeHidden();
    await expect.poll(() => page.evaluate(() => location.hash)).toContain('ep=qin-unify');
    // Space on an event link marks it and never starts the timeline
    const ref2 = ep.locator('.ep-ref[data-ev=dujiangyan]');
    await ref2.focus();
    // (focus scrolls the link into view; the reading settles first)
    await page.waitForTimeout(400);
    await page.keyboard.press('Space');
    await expect.poll(() => state(page).then(s => s.focus?.current)).toBe('dujiangyan');
    expect(await page.evaluate(() => (window as any).__atlas.timeline.playing)).toBe(false);
    // (if the scroll had already marked it, Space opened its card instead; close that)
    if (await page.locator('.card').isVisible()) await page.keyboard.press('Escape');
    await expect(page.locator('.card')).toBeHidden();
    // the other language keeps the episode, its address and the marked event
    await page.locator('.b-lang').click();
    await expect(ep.locator('.ep-title')).toHaveText('Qin conquers the six states');
    expect(await page.evaluate(() => location.hash)).toContain('ep=qin-unify');
    await expect(ep.locator('.ep-ref.cur[data-ev=dujiangyan]')).toHaveCount(1);
    await expect(ep.locator('.ep-p.cur')).toHaveCount(1);
    await page.locator('.b-lang').click();
    await expect(ep.locator('.ep-title')).toHaveText('秦灭六国');
    // a check answers in place
    const chk = ep.locator('.ep-chk').first();
    await chk.scrollIntoViewIfNeeded();
    await chk.locator('.ls-opt').nth(3).click();
    await expect(chk.locator('.ep-why.ok')).toBeVisible();
    // a lesson takes over: the episode closes rather than wait, stale, underneath
    await page.evaluate(() => { location.hash = 'lesson=ch3-1'; });
    await expect(page.locator('[data-testid=lesson]')).toBeVisible();
    await expect(ep).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(ep).toBeHidden();
    // and the annals tab leaves an episode
    await page.evaluate(() => { location.hash = 'ep=qin-unify'; });
    await expect(ep).toBeVisible();
    await page.locator('.b-annals').click();
    await expect(ep).toBeHidden();
  });

  test('works offline after the first visit, and switches rendering quality in settings', async ({ browser }) => {
    const ctx = await browser.newContext({ serviceWorkers: 'allow', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errs: string[] = [];
    page.on('pageerror', e => errs.push(e.message));
    await openApp(page, 'y=1405');
    await expect(page.locator('link[rel=manifest]')).toHaveAttribute('href', /manifest\.webmanifest$/);
    await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 60_000 }).toBe(true);
    // the worker precached the whole build at install, model packs of eras not yet visited included
    const cached = await page.evaluate(async () => {
      const keys = await Promise.all((await caches.keys()).map(async k => (await (await caches.open(k)).keys()).map(r => new URL(r.url).pathname)));
      return keys.flat();
    });
    expect(cached).toContain('/');
    expect(cached).toContain('/data/terrain/east-asia.webp');
    expect(cached.filter(p => /^\/assets\/life-food-.*\.js$/.test(p)).length).toBeGreaterThan(0);
    await ctx.setOffline(true);
    await page.goto('about:blank');
    await openApp(page, 'e=zhenghe&lang=zh');
    await expect.poll(async () => (await state(page)).event).toBe('zhenghe');
    await ctx.setOffline(false);

    // the card's share button copies the deep link, minus device flags
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
    const share = page.locator('.card-nav .card-share');
    await share.click();
    await expect(share).toHaveAttribute('aria-label', '链接已复制');
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toMatch(/#e=zhenghe&lang=zh$/);
    expect(copied).not.toContain('lowfx');

    // 03 sound & display: quality, saved and applied by reloading without ?lowfx
    await page.locator('.b-settings').click();
    const q = page.locator('.settings .quality button');
    await expect(q).toHaveText(['高画质', '省电流畅']);
    await expect(q.nth(1)).toHaveAttribute('aria-checked', 'true');
    await Promise.all([page.waitForURL(u => !u.search.includes('lowfx')), q.nth(0).click()]);
    expect(await page.evaluate(() => localStorage.getItem('ages:quality'))).toBe('"high"');
    expect(errs).toEqual([]);
    await ctx.close();
  });

  test('reports load and GPU failures, and keeps keyboard focus in menus', async ({ page }) => {
    // the heightmap is missing (offline, wrong base path): the boot screen gives way to a message and a reload button
    await page.route('**/data/terrain/**', r => r.fulfill({ status: 404, body: '' }));
    await page.goto('/?lowfx=1#lang=zh');
    await expect(page.locator('.nogl[role=alert]')).toContainText('地图数据加载失败');
    await expect(page.locator('.nogl button')).toHaveText('重新加载');
    await expect(page.locator('#boot')).toHaveCount(0);
    await page.unroute('**/data/terrain/**');

    await page.goto('about:blank');
    await openApp(page, 'lang=zh');
    // keyboard users land inside a menu they open and return to its button when Escape closes it
    await page.locator('.b-hub').focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest('.hub'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('.b-hub')).toBeFocused();
    // the help dialog takes focus and gives it back
    await page.locator('.b-settings').click();
    await page.locator('.b-help2').click();
    await expect(page.locator('.modal .help header button')).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest('.modal'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('.modal:has(.help)')).toBeHidden();

    // a lost GPU context is announced, and the note goes once three.js restores it
    await page.evaluate(() => { (window as any).__lose = (window as any).__atlas.atlas.view.renderer.getContext().getExtension('WEBGL_lose_context'); (window as any).__lose.loseContext(); });
    await expect(page.locator('.gl-lost')).toContainText('显卡');
    await page.evaluate(() => (window as any).__lose.restoreContext());
    await expect(page.locator('.gl-lost')).toHaveCount(0);
    await expect.poll(async () => (await state(page)).frames, { timeout: 30_000 }).toBeGreaterThan(5);
  });

  test('mobile layout keeps the map in focus @mobile', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'e=chibi&lang=zh');
    const card = page.locator('.card');
    await expect(card).toBeVisible();
    const vp = page.viewportSize()!;
    await card.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished))); // slide-in animation
    const cb = (await card.boundingBox())!;
    const sheet = page.locator('.app-col');
    const sb = (await sheet.boundingBox())!;
    expect(cb.y).toBeGreaterThan(vp.height * 0.4);
    expect((await page.locator('.card-main').boundingBox())!.width).toBeGreaterThanOrEqual(vp.width - 1); // sheet spans the full width
    expect(cb.y + cb.height).toBeLessThanOrEqual(sb.y + sb.height + 1);
    expect(sb.y + sb.height).toBeLessThanOrEqual(vp.height + 1);
    // the sheet's handle sets its height: a swipe down to peek (the "now" only), a tap back to half
    const grip = page.locator('.col-grip');
    const gb = (await grip.boundingBox())!;
    await page.mouse.move(gb.x + gb.width / 2, gb.y + gb.height / 2);
    await page.mouse.down();
    await page.mouse.move(gb.x + gb.width / 2, gb.y + gb.height / 2 + 80, { steps: 4 });
    await page.mouse.up();
    await expect(sheet).toHaveAttribute('data-sheet', 'peek');
    await expect.poll(async () => (await sheet.boundingBox())!.height).toBeLessThan(200);
    await expect(page.locator('.tl-year')).toBeVisible();
    await grip.click();
    await expect(sheet).toHaveAttribute('data-sheet', 'half');
    await expect(card).toBeVisible();
    // the selected place is framed above the bottom sheet
    const pt = await page.evaluate(() => (window as any).__atlas.screenOf(113.9, 29.83));
    await expect.poll(async () => (await page.evaluate(() => (window as any).__atlas.screenOf(113.9, 29.83))).y, { timeout: 30_000 }).toBeLessThan(cb.y);
    expect(pt.x).toBeGreaterThan(0);
    await shot(page, 'mobile-event');
    await page.locator('[data-act=play]').click();
    await expect(page.locator('.caption')).toBeVisible();
    await expect(card).toHaveCSS('opacity', '0');
    await shot(page, 'mobile-story');
    await page.locator('.caption [aria-label=停止]').click();
    await openApp(page, 'y=700&lang=zh');
    await setMapPose(page, { lon: 117.1, lat: 36.25, dist: 14, tilt: 0.75 });
    const name = page.locator('.place[data-place=taishan]');
    await expect(name).toBeVisible();
    await name.tap();
    await expect(card.locator('h2')).toHaveText('泰山');

    // Starting a thematic trail on mobile keeps the trail stepper bar clear above the bottom sheet
    await openApp(page, 'trail=capitals&lang=zh');
    const trailBar = page.locator('[data-testid=trail-bar]');
    await expect(trailBar).toBeVisible();
    await expect(card).toBeVisible();
    await card.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
    const sheetBox = (await sheet.boundingBox())!;
    const trailBox = (await trailBar.boundingBox())!;
    expect(trailBox.y + trailBox.height).toBeLessThanOrEqual(sheetBox.y + 2);
    expect(errs).toEqual([]);
  });

  test('renders historical sources, compares two periods, and supports lesson resumption, mistake review & progress backup', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'e=qin_unify&lang=zh');

    // 1. Sources & historical uncertainty on Event Card
    const cardSources = page.locator('[data-testid=card-sources]');
    await unfold(page, '.card details.sec:has([data-testid=card-sources])');
    await expect(cardSources).toBeVisible();
    await expect(cardSources).toContainText('秦始皇本纪');
    await expect(cardSources).toContainText('前221年');

    await page.keyboard.press('Escape');

    // 2. Period Details sources & Two-Period Comparison
    await page.locator('.b-details').click();
    const pv = page.locator('.menu.pv');
    await expect(pv).toBeVisible();
    // our own generated maps (自制疆域) or an imported phase (中国历史地图集)
    await expect(pv.locator('[data-testid=period-sources]')).toContainText(/自制疆域|中国历史地图集/);
    // sources and compare sit in the fold under the learner's summary
    await expect(pv.locator('[data-testid=period-learn]')).toContainText('第3讲');
    await unfold(page, '.pv-more');

    const cmpSelect = pv.locator('[data-testid=compare-select]');
    await expect(cmpSelect).toBeVisible();
    // the Tang map in force in 703 (its phase's first year)
    const tang = await cmpSelect.evaluate((el: HTMLSelectElement) => String(Math.max(...[...el.options].filter(o => o.value).map(o => Number(o.value)).filter(n => n <= 703))));
    await cmpSelect.selectOption(tang);
    await expect(page).toHaveURL(new RegExp(`cmp=${tang}`));
    await expect(pv.locator('[data-testid=compare-card]')).toBeVisible();
    await expect(pv.locator('[data-testid=compare-delta]')).toBeVisible();
    await expect(pv.locator('.pv-cmp-sum')).toContainText('咸阳');
    await expect(pv.locator('.pv-cmp-sum')).toContainText('长安');
    await expect(page.locator('[data-testid=hud-compare]')).toBeVisible();

    // Swap A/B periods
    await pv.locator('[data-act=cmp-swap]').click();
    await expect(page).toHaveURL(new RegExp(`y=${tang}`));
    await expect(page).toHaveURL(/cmp=-221/);

    // Opening an event card while comparison is active preserves cmp in the URL
    await page.goto('/?lowfx=1#e=zhenguan&cmp=-221&lang=zh');
    await expect.poll(() => page.evaluate(() => (window as any).__atlas?.ready)).toBe(true);
    await expect(page).toHaveURL(/#e=zhenguan&cmp=-221&lang=zh/);
    await page.keyboard.press('Escape');
    await expect(page).toHaveURL(/cmp=-221/);

    // Clear comparison
    await page.locator('.b-details').click();
    await pv.locator('[data-act=cmp-clear]').click();
    await expect(pv.locator('[data-testid=compare-card]')).toBeHidden();
    await page.keyboard.press('Escape');

    // 3. Lesson resumption (including check phase answers), mistake review & progress backup + undo reset
    await practice(page, 'path-course');
    const course = page.locator('.course');
    await expect(course).toBeVisible();
    await course.locator('.tabs [data-book=g7a]').click();
    await course.locator('.u-ls[data-lesson="g7a-3"]').click();
    const ls = page.locator('[data-testid=lesson]');
    await expect(ls).toBeVisible();
    await ls.locator('[data-act=next]').click();
    await ls.locator('[data-act=next]').click();
    await expect(ls.locator('.ls-n')).toHaveText(`3 / ${LESSON.get('g7a-3')!.steps.length}`);
    await page.keyboard.press('Escape');

    // Re-open course picker: Resume button restores step 3
    await practice(page, 'path-course');
    const resumeBtn = course.locator('[data-act=resume-lesson]');
    await expect(resumeBtn).toBeVisible();
    await expect(resumeBtn).toContainText('3');
    await resumeBtn.click();
    await expect(ls.locator('.ls-n')).toHaveText(`3 / ${LESSON.get('g7a-3')!.steps.length}`);
    await page.keyboard.press('Escape');

    // Progress backup export / reset / undo-reset / import (including typed mistakes)
    await practice(page, 'path-course');
    await course.locator('[data-act=toggle-backup]').click();
    const backup = course.locator('[data-testid=progress-backup]');
    await expect(backup).toBeVisible();
    const jsonTa = backup.locator('[data-testid=progress-json]');
    const savedObj = JSON.parse(await jsonTa.inputValue());
    expect(savedObj.version).toBe(2);
    savedObj.mistakes = ['when:qin_unify', 'choice:g7a-3:0'];
    const savedJson = JSON.stringify(savedObj);

    await backup.locator('[data-act=reset-progress]').click();
    await expect(course.locator('[data-act=resume-lesson]')).toBeHidden();
    await expect(course.locator('[data-act=review-mistakes]')).toBeHidden();
    // One-click Undo reset restores the pre-reset state
    await expect(backup.locator('[data-act=undo-reset]')).toBeVisible();
    await backup.locator('[data-act=undo-reset]').click();
    await expect(course.locator('[data-act=resume-lesson]')).toBeVisible();

    // Restore from saved JSON with typed mistakes
    await course.locator('[data-testid=progress-json]').fill(savedJson);
    await course.locator('[data-act=import-progress]').click();
    await expect(course.locator('[data-act=resume-lesson]')).toBeVisible();
    const mistakesBtn = course.locator('[data-act=review-mistakes]');
    await expect(mistakesBtn).toBeVisible();
    await expect(mistakesBtn).toContainText('(2)');

    // Launch mistake review quiz and verify post-answer explanation
    await mistakesBtn.click();
    const qz = page.locator('section.quiz');
    await expect(qz).toBeVisible();
    if (await qz.locator('.qz-opts .opt').count()) {
      await qz.locator('.qz-opts .opt').first().click();
    } else {
      await page.mouse.click(500, 400);
    }
    await expect(qz.locator('[data-testid=quiz-explain]')).toBeVisible();
    expect(errs).toEqual([]);
  });

  test('supports year & life search, card place/lesson cross-links, world synchronism, and thematic trails', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'e=qin_unify&lang=zh');

    // 1. World Synchronism on Event Card & Period Details
    const cardWorld = page.locator('[data-testid=card-world]');
    await unfold(page, '.card details.sec:has([data-testid=card-world])');
    await expect(cardWorld).toBeVisible();
    await expect(cardWorld).toContainText('布匿战争');

    // 2. Clickable Place pin on Event Card -> opens Place Card
    await page.locator('.card [data-act=open-place]').click();
    await expect(page.locator('.card h2')).toContainText('咸阳');
    await expect(page).toHaveURL(/#p=xianyang/);

    // 3. Clickable Textbook Unit on Event Card -> launches Lesson player
    await page.goto('/?lowfx=1#e=qin_unify&lang=zh');
    await expect.poll(() => page.evaluate(() => (window as any).__atlas?.ready)).toBe(true);
    await unfold(page, '.card details.sec:has([data-act=open-lesson])');
    await page.locator('.card [data-act=open-lesson]').first().click();
    const ls = page.locator('[data-testid=lesson]');
    await expect(ls).toBeVisible();
    await expect(page).toHaveURL(/#lesson=g7a-3/);
    await page.keyboard.press('Escape');

    // 4. Omnibox Search 2.0: year jump ("1405") and everyday life ("马球")
    const q = page.locator('.search input.q');
    await q.fill('1405');
    await expect(page.locator('.search .hits .ty-year')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect.poll(async () => (await state(page)).year).toBe(1405);

    await q.fill('马球');
    await expect(page.locator('.search .hits .ty-life')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator('.card h2')).toHaveText('马球');
    await page.keyboard.press('Escape');

    // 5. Period Details World Synchronism
    await page.locator('.b-details').click();
    const pv = page.locator('.menu.pv');
    await unfold(page, '.pv-more');
    await expect(pv.locator('[data-testid=period-world]')).toBeVisible();
    await page.keyboard.press('Escape');

    // 6. Cross-Dynasty Thematic Trails in Study Hall
    await page.locator('.b-hub').click();
    await page.locator('.hub [data-tab=trails]').click();
    await expect(page.locator('[data-testid=hub-trails]')).toBeVisible();
    await page.locator('.hub [data-trail=capitals]').click();

    const trailBar = page.locator('[data-testid=trail-bar]');
    await expect(trailBar).toBeVisible();
    await expect(trailBar.locator('[data-testid=trail-index]')).toHaveText(`1 / ${TRAIL.get('capitals')!.stops.length}`);
    await expect(page).toHaveURL(/trail=capitals/);
    await expect(page.locator('.card h2')).toContainText('夏朝建立');

    await trailBar.locator('[data-act=trail-next]').click();
    await expect(trailBar.locator('[data-testid=trail-index]')).toHaveText(`2 / ${TRAIL.get('capitals')!.stops.length}`);
    await expect(page).toHaveURL(/trail=capitals&ts=1/);
    await expect(page.locator('.card h2')).toContainText('盘庚迁殷');

    // Keyboard [ / ] steps along the active trail
    await page.keyboard.press(']');
    await expect(trailBar.locator('[data-testid=trail-index]')).toHaveText(`3 / ${TRAIL.get('capitals')!.stops.length}`);
    await page.keyboard.press('[');
    await expect(trailBar.locator('[data-testid=trail-index]')).toHaveText(`2 / ${TRAIL.get('capitals')!.stops.length}`);

    await trailBar.locator('[data-act=trail-close]').click();
    await expect(trailBar).toBeHidden();
    await expect(page).not.toHaveURL(/trail=/);

    // 7. Card trail pills ([data-testid="card-trails"]), Place capital chips ([data-testid="place-capitals"]),
    //    Era territorial phases & compare ([data-testid="era-phases"]), and Chronicle kind filter ([data-testid="chronicle-kinds"])
    await page.goto('/?lowfx=1#p=xian&y=700&lang=zh');
    await expect.poll(() => page.evaluate(() => (window as any).__atlas?.ready)).toBe(true);
    const placeCaps = page.locator('[data-testid=place-capitals]');
    await expect(placeCaps).toBeVisible();
    await expect(placeCaps).toContainText('唐');
    await expect(page.locator('[data-testid=card-trails]')).toBeVisible();
    await page.locator('[data-testid=card-trails] [data-trail=capitals]').click();
    await expect(trailBar).toBeVisible();
    await trailBar.locator('[data-act=trail-close]').click();

    // Open the Tang Era card from its chapter in the annals and verify #era=tang deep link, territorial phases + toggle compare
    await page.locator('.b-annals').click();
    await page.locator('.an-era[data-era=tang] .an-era-n').click();
    await expect(page).toHaveURL(/#era=tang/);
    const eraPhases = page.locator('[data-testid=era-phases]');
    await expect(eraPhases).toBeVisible();
    const firstCmpBtn = eraPhases.locator('[data-act=era-compare]').first();
    await firstCmpBtn.click();
    await expect(page).toHaveURL(/cmp=/);
    await expect(firstCmpBtn).toHaveClass(/on/);
    // Clicking the same phase compare button again toggles comparison off
    await firstCmpBtn.click();
    await expect(page).not.toHaveURL(/cmp=/);
    await expect(firstCmpBtn).not.toHaveClass(/on/);

    // Open Period Details, filter Chronicle by 3D Story, and answer the Phase Quick Check ([data-testid="period-check"])
    await page.locator('.b-details').click();
    const chKinds = pv.locator('[data-testid=chronicle-kinds]');
    await expect(chKinds).toBeVisible();
    const allCount = await pv.locator('.ch-list > li').count();
    await chKinds.locator('[data-kind=story]').click();
    const storyCount = await pv.locator('.ch-list > li').count();
    expect(storyCount).toBeGreaterThan(0);
    expect(storyCount).toBeLessThan(allCount);

    const periodCheck = pv.locator('[data-testid=period-check]');
    await expect(periodCheck).toBeVisible();
    await periodCheck.locator('[data-act=period-opt]').first().click();
    await expect(periodCheck.locator('[data-testid=period-check-why]')).toBeVisible();
    await page.keyboard.press('Escape');

    // Launch Era Quiz directly from the open Tang Era card ([data-act="era-quiz"])
    await page.locator('.card [data-act=era-quiz]').click();
    const qz = page.locator('section.quiz');
    await expect(qz).toBeVisible();
    expect(errs).toEqual([]);
  });

  test('keeps place markers, 3D models and period panels stable during timeline playback across dynasties', async ({ page }) => {
    const errs = watchErrors(page);
    await openApp(page, 'y=650&lang=zh');
    await setMapPose(page, { lon: 111, lat: 34.5, dist: 34, tilt: 0.78 });
    await expect.poll(async () => (await state(page)).pose.dist).toBeCloseTo(34, 0);
    await expect(page.locator('.place[data-place=xian].modeled.on')).toBeVisible();
    await expect.poll(() => page.evaluate(() => Boolean((window as any).__atlas.atlas.eraReady))).toBe(true);

    // 1. Real timeline playback within a dynasty (650 -> 720 CE): monitor every frame for .place flicker or .b DOM churn
    const playbackReport = await page.evaluate(async () => {
      const app = (window as any).__atlas;
      const places = [...document.querySelectorAll<HTMLElement>('.place')];
      const capState = new Map<HTMLElement, boolean>();
      for (const el of places) capState.set(el, el.classList.contains('cap'));
      let unnecessaryIconMutations = 0;
      const mo = new MutationObserver(muts => {
        for (const m of muts) {
          const b = (m.target as HTMLElement).closest('.b');
          const placeEl = b?.closest<HTMLElement>('.place');
          if (!placeEl) continue;
          const nowCap = placeEl.classList.contains('cap');
          if (capState.get(placeEl) === nowCap) unnecessaryIconMutations++;
          capState.set(placeEl, nowCap);
        }
      });
      for (const el of places) {
        const b = el.querySelector('.b');
        if (b) mo.observe(b, { childList: true, subtree: true });
      }

      const transitions = new Map<string, boolean[]>();
      const candidateMajorIds = ['xian', 'luoyang', 'kaifeng', 'nanjing', 'beijing', 'chengdu', 'hangzhou', 'wuhan', 'guangzhou'];
      const activeMajorIds = candidateMajorIds.filter(id =>
        document.querySelector<HTMLElement>(`.place[data-place="${id}"]`)?.classList.contains('on')
      );
      const majorDropouts: string[] = [];
      let modeledDropouts = 0;
      let frames = 0;

      app.timeline.speed = 1;
      app.timeline.setPlaying(true);

      await new Promise<void>(resolve => {
        const step = () => {
          frames++;
          if (app.timeline.year < 720) {
            app.timeline.set(Math.min(720, app.timeline.year + 3), false);
          }
          for (const el of places) {
            const id = el.dataset.place!;
            const on = el.classList.contains('on');
            const hist = transitions.get(id) ?? [];
            if (hist.length === 0 || hist[hist.length - 1] !== on) hist.push(on);
            transitions.set(id, hist);
          }
          for (const id of activeMajorIds) {
            const el = document.querySelector<HTMLElement>(`.place[data-place="${id}"]`);
            if (!el || !el.classList.contains('on')) majorDropouts.push(`${id}@${app.timeline.year}`);
          }
          const xian = document.querySelector<HTMLElement>('.place[data-place="xian"]');
          if (!xian?.classList.contains('modeled')) modeledDropouts++;
          if (app.timeline.year >= 720 && frames >= 20) {
            app.timeline.setPlaying(false);
            resolve();
          } else {
            requestAnimationFrame(step);
          }
        };
        requestAnimationFrame(step);
      });
      mo.disconnect();

      const placeFlickers: string[] = [];
      for (const [id, hist] of transitions) {
        // Any on -> off -> on or off -> on -> off (>= 3 states) during within-dynasty playback is a flicker
        if (hist.length >= 3) placeFlickers.push(`${id}:${hist.map(v => (v ? 1 : 0)).join('')}`);
      }
      return { frames, activeMajorCount: activeMajorIds.length, unnecessaryIconMutations, placeFlickers, majorDropouts: [...new Set(majorDropouts)], modeledDropouts };
    });

    expect(playbackReport.frames).toBeGreaterThan(10);
    expect(playbackReport.activeMajorCount).toBeGreaterThanOrEqual(2);
    expect(playbackReport.unnecessaryIconMutations).toBe(0);
    expect(playbackReport.placeFlickers).toEqual([]);
    expect(playbackReport.majorDropouts).toEqual([]);
    expect(playbackReport.modeledDropouts).toBe(0);

    // 1b. Every dynasty's 3D scenery and capital models stand on land (never in the sea) on the terrain heightmap
    const allEraModels = ERAS.filter(e => e.scope === 'china').flatMap(era => {
      const cap = era.capital ? PLACE.get(era.capital) : undefined;
      const capEntry = cap ? [{ id: `${era.id}:cap:${era.capital}`, lon: cap.lon, lat: cap.lat }] : [];
      const items = sceneryOf(era).map(s => ({
        id: `${era.id}:${s.kind}:${s.life?.id ?? s.name?.zh ?? s.event}`,
        lon: s.lon,
        lat: s.lat,
      }));
      return [...capEntry, ...items];
    });
    const seaModels = await page.evaluate(models => {
      const geo = (window as any).__atlas.atlas.geo;
      const footprintOnLand = (lon: number, lat: number, r = 0.32) => {
        if (!geo.isLand(lon, lat)) return false;
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4;
          if (!geo.isLand(lon + r * Math.cos(a) * 1.15, lat + r * Math.sin(a))) return false;
        }
        return true;
      };
      return models.filter(m => !footprintOnLand(m.lon, m.lat)).map(m => `${m.id}@${m.lon.toFixed(2)},${m.lat.toFixed(2)}`);
    }, allEraModels);
    expect(seaModels).toEqual([]);

    // 2. Cross-dynasty transitions & interregnum years (-206..-203 BCE, 24 CE, and Sui 614 -> Tang 624) with Period Details open
    // (playing the annals moves the camera along with the entries, once the last one settles: frame Xi'an again after it,
    // and again if a glide queued by the playback starts late — the pose must hold for a few frames)
    await expect.poll(async () => {
      await setMapPose(page, { lon: 111, lat: 34.5, dist: 34, tilt: 0.78 });
      const p0 = (await state(page)).pose;
      await nextFrames(page, 3);
      const flying = await page.evaluate(() => (window as any).__atlas.atlas.view.flying);
      const p1 = (await state(page)).pose;
      return !flying && Math.abs(p1.lon - p0.lon) + Math.abs(p1.lat - p0.lat) < 0.05;
    }).toBe(true);
    await page.locator('.b-details').click();
    const pv = page.locator('.menu.pv');
    await expect(pv).toBeVisible();

    const crossDynastyReport = await page.evaluate(async () => {
      const app = (window as any).__atlas;
      const places = [...document.querySelectorAll<HTMLElement>('.place')];
      const blankEraYears: number[] = [];
      const frameFlickers: string[] = [];
      const suiTangDropouts: string[] = [];

      const stepYear = async (y: number, trackSuiTang = false) => {
        app.timeline.set(y, true);
        const hist = new Map<string, boolean[]>();
        for (let i = 0; i < 4; i++) {
          await new Promise<void>(r => requestAnimationFrame(() => r()));
          const eraText = document.querySelector('.tl-era')?.textContent?.trim() ?? '';
          if (!eraText) blankEraYears.push(y);
          for (const el of places) {
            const id = el.dataset.place!;
            const on = el.classList.contains('on');
            const seq = hist.get(id) ?? [];
            if (seq.length === 0 || seq[seq.length - 1] !== on) seq.push(on);
            hist.set(id, seq);
          }
          if (trackSuiTang) {
            const xian = document.querySelector<HTMLElement>('.place[data-place="xian"]');
            if (!xian?.classList.contains('modeled') || !xian?.classList.contains('on')) {
              const marks = app.atlas.marks.filter((m: any) => m.place?.id === 'xian').map((m: any) => `${m.layer}:${m.prio}:shown=${m.layout?.shown}`);
              suiTangDropouts.push(`${y}#${i}:m=${xian?.classList.contains('modeled')},on=${xian?.classList.contains('on')},marks=[${marks.join(',')}]`);
            }
          }
        }
        for (const [id, seq] of hist) {
          if (seq.length >= 3) frameFlickers.push(`${id}@${y}:${seq.map(v => (v ? 1 : 0)).join('')}`);
        }
      };

      for (const y of [-208, -206, -204, -202, -198, 18, 24, 30, 605]) {
        await stepYear(y, false);
      }
      while (!app.atlas.eraReady || !document.querySelector('.place[data-place="xian"]')?.classList.contains('modeled')) {
        await new Promise<void>(r => requestAnimationFrame(() => r()));
      }
      await stepYear(614, true);
      await stepYear(618, true);
      await stepYear(624, true);

      return {
        blankEraYears,
        frameFlickers: [...new Set(frameFlickers)],
        suiTangDropouts,
        eraChip: document.querySelector('.pv-era')?.textContent?.trim() ?? '',
      };
    });

    expect(crossDynastyReport.blankEraYears).toEqual([]);
    expect(crossDynastyReport.frameFlickers).toEqual([]);
    expect(crossDynastyReport.suiTangDropouts).toEqual([]);
    expect(crossDynastyReport.eraChip).toBe('唐');
    await expect.poll(() => page.evaluate(() => {
      const atlas = (window as any).__atlas.atlas;
      const scenery = atlas.marks.filter((m: any) => m.layer === 'scenery' && m.g.parent && m.g.visible);
      return Boolean(atlas.eraReady) && scenery.length >= 4;
    })).toBe(true);

    // 3. Language switching preserves Period Comparison & answered Phase Quick Check state
    await unfold(page, '.pv-more');
    const cmpSelect = pv.locator('[data-testid=compare-select]');
    await cmpSelect.selectOption('-221');
    await expect(pv.locator('[data-testid=compare-card]')).toBeVisible();
    const periodCheck = pv.locator('[data-testid=period-check]');
    await periodCheck.locator('[data-act=period-opt]').first().click();
    await expect(periodCheck.locator('[data-testid=period-check-why]')).toBeVisible();

    await switchLang(page);
    await expect(pv.locator('[data-testid=compare-card]')).toContainText('221 BCE');
    await expect(page.locator('[data-testid=hud-compare]')).toContainText('221 BCE');
    await expect(periodCheck.locator('[data-testid=period-check-why]')).toBeVisible();
    await page.keyboard.press('Escape');

    // 4. Omnibox trail search + language switching during an active trail + parallel-lane dynasty quiz
    const q = page.locator('.search input.q');
    await q.fill('Maritime Silk Roads');
    const trailHit = page.locator('.search .hits li').filter({ has: page.locator('.ty-trail') }).first();
    await expect(trailHit).toBeVisible();
    await trailHit.click();
    const trailBar = page.locator('[data-testid=trail-bar]');
    await expect(trailBar).toBeVisible();
    await expect(trailBar.locator('.tb-title')).toContainText('Silk Roads');
    await trailBar.locator('[data-act=trail-next]').click();
    await expect(trailBar.locator('[data-testid=trail-index]')).toHaveText(`2 / ${TRAIL.get('silk-maritime')!.stops.length}`);

    await switchLang(page);
    await expect(trailBar.locator('.tb-title')).toContainText('丝路驼铃');
    await expect(trailBar.locator('[data-testid=trail-index]')).toHaveText(`2 / ${TRAIL.get('silk-maritime')!.stops.length}`);
    await trailBar.locator('[data-act=trail-close]').click();

    // 5. Clicking a dynasty capital chip on a scrolled Place Card preserves scrollTop and updates historical name
    await page.evaluate(() => { location.hash = '#p=xian&y=700&lang=zh'; });
    await expect(page.locator('.card h2')).toHaveText('长安');
    await page.evaluate(() => { document.querySelector<HTMLElement>('.card-body')!.scrollTop = 180; });
    const whanChip = page.locator('[data-testid=place-capitals] [data-act=jump-capital]').filter({ hasText: '西汉' });
    await whanChip.click();
    await expect(whanChip).toHaveClass(/on/);
    const scrollAfter = await page.evaluate(() => document.querySelector<HTMLElement>('.card-body')!.scrollTop);
    expect(scrollAfter).toBeGreaterThan(0);

    await practice(page, 'path-quiz');
    const qz = page.locator('section.quiz');
    await expect(qz).toBeVisible();
    const qzEra = qz.locator('[data-testid=quiz-era]');
    await qzEra.selectOption('liao');
    await qz.locator('[data-act=start]').click();
    await expect(qz.locator('.qz-q')).not.toBeEmpty();
    expect(errs).toEqual([]);
  });
});

