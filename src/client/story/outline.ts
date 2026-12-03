import { tr, type Lang } from '../../shared/data/i18n.ts';
import type { StoryStep } from '../../shared/data/types.ts';

/**
 * A text equivalent of what a story draws on the map, for listeners who cannot see it: the places it stops at (its
 * banners, in order: a journey's stops), what it marks (labelled routes, armies, fleets and models) and the battles
 * it stages. Empty when the story names nothing on the map.
 */
export function storyOutline(steps: StoryStep[], L: Lang): string {
  const stops: string[] = [], marks: string[] = [], battles: string[] = [];
  const add = (list: string[], s: string) => { if (s && !list.includes(s)) list.push(s); };
  for (const st of steps) {
    switch (st.do) {
      case 'banner': {
        const name = tr(st.text, L);
        // a place named twice in a row is one stop
        if (name && stops[stops.length - 1] !== name) stops.push(name);
        break;
      }
      case 'route': case 'army': case 'fleet': case 'spawn':
        add(marks, tr(st.label, L));
        break;
      case 'clash':
        if (st.labels) add(battles, st.labels.map(s => tr(s, L)).filter(Boolean).join(L === 'zh' ? ' 对 ' : ' vs '));
        break;
    }
  }
  const parts = L === 'zh'
    ? [stops.length ? `${stops.length > 1 ? '途经' : '地点'}：${stops.join(' → ')}` : '', marks.length ? `标注：${marks.join('、')}` : '', battles.length ? `交战：${battles.join('；')}` : '']
    : [stops.length ? `${stops.length > 1 ? 'route' : 'place'}: ${stops.join(' → ')}` : '', marks.length ? `marked: ${marks.join(', ')}` : '', battles.length ? `battle: ${battles.join('; ')}` : ''];
  const body = parts.filter(Boolean);
  if (!body.length) return '';
  return L === 'zh' ? `地图上，${body.join('；')}。` : `On the map: ${body.join('; ')}.`;
}

/** What a caption announces: the title and banners shown since the previous caption, then the caption itself. */
export function announcement(lead: string[], text: string, L: Lang): string {
  const parts = [...lead, text].map(s => s.trim()).filter(Boolean);
  // each lead part ends in a full stop (unless it already ends in punctuation), so a reader pauses between them
  const end = (s: string) => (/[。！？.!?：:]$/.test(s) ? s : s + (L === 'zh' ? '。' : '.'));
  return parts.map((s, i) => (i < parts.length - 1 ? end(s) : s)).join(L === 'zh' ? '' : ' ');
}
