import { describe, expect, it } from 'vitest';
import { announcement, storyOutline } from '../../src/client/story/outline.ts';
import { journeyStory } from '../../src/shared/data/stories.ts';
import { JOURNEYS } from '../../src/shared/data/corpus.ts';
import type { StoryStep } from '../../src/shared/data/types.ts';

const i = (zh: string, en = zh) => ({ zh, en });

describe('storyOutline', () => {
  it('lists the stops in order, the marked routes and the battles', () => {
    const steps: StoryStep[] = [
      { do: 'title', text: i('张骞出使西域', 'Zhang Qian') },
      { do: 'banner', lon: 108.9, lat: 34.3, text: i('长安', "Chang'an"), sub: i('出发', 'setting out') },
      { do: 'route', pts: [[108.9, 34.3], [94.7, 40.1]], dur: 3, label: i('丝绸之路', 'Silk Road') },
      { do: 'banner', lon: 94.7, lat: 40.1, text: i('敦煌', 'Dunhuang') },
      { do: 'banner', lon: 94.7, lat: 40.1, text: i('敦煌', 'Dunhuang') },
      { do: 'army', pts: [[1, 1], [2, 2]], color: '#f00', dur: 2, label: i('丝绸之路', 'Silk Road') },
      { do: 'clash', lon: 1, lat: 1, a: '#f00', b: '#00f', labels: [i('汉军', 'Han'), i('匈奴', 'Xiongnu')] },
      { do: 'caption', text: i('一句', 'A line') },
    ];
    expect(storyOutline(steps, 'zh')).toBe('地图上，途经：长安 → 敦煌；标注：丝绸之路；交战：汉军 对 匈奴。');
    expect(storyOutline(steps, 'en')).toBe("On the map: route: Chang'an → Dunhuang; marked: Silk Road; battle: Han vs Xiongnu.");
  });

  it('is empty when the story names nothing on the map, and says "place" for a single stop', () => {
    expect(storyOutline([{ do: 'fly', lon: 1, lat: 1 }, { do: 'caption', text: i('x') }], 'en')).toBe('');
    expect(storyOutline([{ do: 'banner', lon: 1, lat: 1, text: i('洛阳', 'Luoyang') }], 'en')).toBe('On the map: place: Luoyang.');
  });

  it('gives every journey its stops in order', () => {
    expect(JOURNEYS.length).toBeGreaterThan(0);
    for (const j of JOURNEYS) {
      const out = storyOutline(journeyStory(j), 'zh');
      const names = j.stops.map(s => s.name.zh).filter((n, k, a) => n !== a[k - 1]);
      expect(out, j.id).toContain(names.join(' → '));
    }
  });
});

describe('announcement', () => {
  it('reads the title and banners before the caption, each closed by a full stop', () => {
    expect(announcement(['张骞出使西域', '长安：出发'], '张骞从长安出发。', 'zh')).toBe('张骞出使西域。长安：出发。张骞从长安出发。');
    expect(announcement(["Chang'an: setting out"], 'He leaves.', 'en')).toBe("Chang'an: setting out. He leaves.");
    expect(announcement(['Already ended!'], 'Next', 'en')).toBe('Already ended! Next');
    expect(announcement([], 'Only', 'en')).toBe('Only');
  });
});
