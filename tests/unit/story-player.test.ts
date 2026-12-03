import { afterEach, describe, expect, it, vi } from 'vitest';
import { StoryPlayer } from '../../src/client/story/player.ts';
import type { Atlas } from '../../src/client/scene/atlas.ts';
import type { StoryStep } from '../../src/shared/data/types.ts';

/** A story clock like Fx's: tweens advance only when not paused, scaled by speed; clearing the story resolves them. */
function fakeAtlas() {
  const tweens: { left: number; done: () => void }[] = [];
  const fx = {
    paused: false,
    speed: 1,
    year: 0,
    wait(dur: number) { return new Promise<void>(done => { tweens.push({ left: dur, done }); }); },
    tick(sec: number) {
      const d = fx.paused ? 0 : sec * fx.speed;
      for (const t of tweens.slice()) { t.left -= d; if (t.left <= 0) { tweens.splice(tweens.indexOf(t), 1); t.done(); } }
    },
    clear(layer: string) { if (layer === 'story') for (const t of tweens.splice(0)) t.done(); },
    finishTweens() { for (const t of tweens.splice(0)) t.done(); },
  };
  const atlas = { fx, lang: 'en', view: { cancelFlight() {} } } as unknown as Atlas;
  return { atlas, fx };
}

const flush = async () => { for (let i = 0; i < 10; i++) await Promise.resolve(); };

describe('StoryPlayer', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('a pause holds the ending of a story whose last step runs in parallel', async () => {
    vi.useFakeTimers();
    const { atlas, fx } = fakeAtlas();
    const p = new StoryPlayer(atlas, { onCaption() {}, onYear() {}, onState() {} });
    const steps: StoryStep[] = [{ do: 'wait', dur: 30, par: true } as StoryStep];
    let ended: boolean | null = null;
    void p.playSteps(steps).then(r => { ended = r; });
    await flush();
    p.pause();
    expect(fx.paused).toBe(true);
    // ten real seconds pass while paused: the story must not finish (or unpause itself)
    for (let i = 0; i < 100; i++) { await vi.advanceTimersByTimeAsync(100); fx.tick(0.1); }
    expect(ended).toBe(null);
    expect(p.state).toBe('paused');
    p.resume();
    for (let i = 0; i < 41; i++) { fx.tick(0.1); await flush(); }
    expect(ended).toBe(true);
    expect(p.state).toBe('idle');
  });

  it('announces the map outline, the title and banners once, with the next caption, and hands over the map outline', async () => {
    const { atlas, fx } = fakeAtlas();
    Object.assign(fx, { banner: () => Promise.resolve() });
    const said: (string | undefined)[] = [], outlines: string[] = [];
    const p = new StoryPlayer(atlas, { onCaption: (_t, _i, _n, spoken) => said.push(spoken), onOutline: o => outlines.push(o), onYear() {}, onState() {}, onTitle() {} });
    const en = (s: string) => ({ zh: s, en: s });
    const steps: StoryStep[] = [
      { do: 'title', text: en('Journey'), sub: en('100 BCE'), dur: 0.1 },
      { do: 'banner', lon: 0, lat: 0, text: en('Luoyang'), sub: en('start') },
      { do: 'caption', text: en('He sets out.'), dur: 0.1 },
      { do: 'caption', text: en('He arrives.'), dur: 0.1 },
    ];
    void p.playSteps(steps);
    for (let k = 0; k < 40; k++) { fx.tick(1); await flush(); }
    expect(outlines).toEqual(['On the map: place: Luoyang.']);
    expect(said).toEqual(['On the map: place: Luoyang. Journey: 100 BCE. Luoyang: start. He sets out.', 'He arrives.']);
  });
});
