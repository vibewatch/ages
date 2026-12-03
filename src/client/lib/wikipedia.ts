/**
 * Wikipedia client for the background-reading panel. One CORS request per article to the MediaWiki action API
 * (plain-text extract + lead image + short description). Text is rendered with textContent only, never as HTML.
 * If an item only names an article in the other language, the title is resolved through interlanguage links.
 * A 429 or 5xx gets one more try (Retry-After honoured, capped at 4 s); offline and timeouts are not retried.
 */
import type { Lang, Wiki } from '../../shared/data/types.ts';
import { httpError, retrying } from './retry.ts';

interface WikiSection { title: string; level: number; paras: string[] }
export interface WikiArticle {
  lang: Lang;
  title: string;
  url: string;
  description?: string;
  image?: { src: string; width: number; height: number };
  lead: string[];
  sections: WikiSection[];
  /** rough reading time in minutes */
  minutes: number;
}

const HOST: Record<Lang, string> = { en: 'en.wikipedia.org', zh: 'zh.wikipedia.org' };
const SKIP = new Set([
  'see also', 'references', 'external links', 'notes', 'further reading', 'bibliography', 'sources', 'citations', 'footnotes', 'gallery', 'explanatory notes',
  '参见', '参考文献', '外部链接', '注释', '延伸阅读', '参考资料', '参考', '注释和参考文献', '脚注', '相关条目', '外部連結', '參見', '參考文獻', '註釋', '图集', '画廊', '参考来源', '注解', '腳註', '扩展阅读',
]);

/** Article titles use the straight apostrophe; the data's prose style writes curly ones (Xi’an Incident). */
const wikiTitle = (t: string): string => t.replace(/[’‘]/g, "'");

export function articleUrl(l: Lang, title: string): string {
  return `https://${HOST[l]}/wiki/${encodeURIComponent(wikiTitle(title).replace(/ /g, '_'))}${l === 'zh' ? '?variant=zh-cn' : ''}`;
}

/**
 * The lead image, only when it is an https file on upload.wikimedia.org with sane dimensions (the one image host the
 * CSP allows): anything else the API might return is dropped rather than put into an <img>.
 */
export function thumbOf(t: { source?: unknown; width?: unknown; height?: unknown } | undefined): WikiArticle['image'] {
  if (!t || typeof t.source !== 'string') return undefined;
  let u: URL;
  try { u = new URL(t.source); } catch { return undefined; }
  if (u.protocol !== 'https:' || u.hostname !== 'upload.wikimedia.org' || u.username || u.password || u.port) return undefined;
  const dim = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n) && n > 0 && n <= 10_000;
  return dim(t.width) && dim(t.height) ? { src: u.href, width: t.width, height: t.height } : undefined;
}

/** Splits an `exsectionformat=wiki` extract into lead paragraphs and sections, dropping reference-style sections. */
export function parseExtract(text: string): { lead: string[]; sections: WikiSection[] } {
  const lead: string[] = [];
  const sections: WikiSection[] = [];
  let cur: WikiSection | null = null;
  let skipBelow = 0;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const m = /^(={2,6})\s*(.+?)\s*\1$/.exec(line);
    if (m) {
      const level = m[1].length;
      if (skipBelow && level > skipBelow) continue;
      skipBelow = 0;
      if (SKIP.has(m[2].toLowerCase())) { skipBelow = level; cur = null; continue; }
      cur = { title: m[2], level, paras: [] };
      sections.push(cur);
      continue;
    }
    if (skipBelow) continue;
    (cur ? cur.paras : lead).push(line);
  }
  const hasBody = (i: number): boolean => {
    for (let j = i; j < sections.length && (j === i || sections[j].level > sections[i].level); j++) if (sections[j].paras.length) return true;
    return false;
  };
  return { lead, sections: sections.filter((_, i) => hasBody(i)) };
}

async function api(l: Lang, params: Record<string, string>): Promise<unknown> {
  const q = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', origin: '*', redirects: '1', ...params });
  // zh: a title written in simplified characters finds an article stored under traditional ones (金谷園, 點茶)
  if (l === 'zh') { q.set('variant', 'zh-cn'); q.set('converttitles', '1'); }
  // a stalled network must not leave the reader on its placeholder (and a cached promise) forever; a busy server (429 —
  // a whole school shares one address — or 5xx) gets one more try after a short pause, offline and timeouts none
  return retrying(async () => {
    const r = await fetch(`https://${HOST[l]}/w/api.php?${q}`, { signal: AbortSignal.timeout(15_000) });
    if (!r.ok) throw httpError('wikipedia', r.status, r.headers.get('retry-after'));
    return r.json();
  }, { tries: 2, base: 1500, cap: 4000 });
}

interface Page { title: string; missing?: boolean; extract?: string; description?: string; varianttitles?: Record<string, string>; thumbnail?: { source: string; width: number; height: number }; langlinks?: { lang: string; title: string }[] }

async function load(l: Lang, title: string): Promise<WikiArticle | null> {
  const j = await api(l, {
    prop: 'extracts|pageimages|description|info', inprop: 'varianttitles', explaintext: '1', exsectionformat: 'wiki',
    piprop: 'thumbnail', pithumbsize: '800', titles: wikiTitle(title),
  }) as { query?: { pages?: Page[] } };
  const p = j.query?.pages?.[0];
  if (!p || p.missing || !p.extract) return null;
  const { lead, sections } = parseExtract(p.extract);
  // zh: characters (~400/min); en: words (~220/min)
  const units = [...lead, ...sections.flatMap(s => s.paras)].reduce((n, s) => n + (l === 'zh' ? s.length : s.split(/\s+/).length), 0);
  return {
    lang: l,
    title: (l === 'zh' && p.varianttitles?.['zh-cn']) || p.title,
    url: articleUrl(l, p.title),
    description: p.description,
    lead, sections,
    minutes: Math.max(1, Math.round(units / (l === 'zh' ? 400 : 220))),
    image: thumbOf(p.thumbnail),
  };
}

/** The title of `title` (in `from`) on the `to` wiki, via interlanguage links. */
async function translateTitle(from: Lang, title: string, to: Lang): Promise<string | null> {
  const j = await api(from, { prop: 'langlinks', lllang: to, titles: wikiTitle(title) }) as { query?: { pages?: Page[] } };
  return j.query?.pages?.[0]?.langlinks?.[0]?.title ?? null;
}

const cache = new Map<string, Promise<WikiArticle | null>>();

/** Fetches (once per session) the article for an item in `l`; resolves null if none exists, rejects when offline. */
export function fetchArticle(wiki: Wiki, l: Lang): Promise<WikiArticle | null> {
  const k = `${l}:${wiki.zh ?? ''}|${wiki.en ?? ''}`;
  let p = cache.get(k);
  if (!p) {
    p = (async () => {
      const own = wiki[l];
      if (own) return load(l, own);
      const other: Lang = l === 'zh' ? 'en' : 'zh';
      const src = wiki[other];
      if (!src) return null;
      const t = await translateTitle(other, src, l);
      return t ? load(l, t) : null;
    })();
    cache.set(k, p);
    p.catch(() => cache.delete(k));
  }
  return p;
}

/** Link to the article (search link when only the other language's title is known). */
export function wikiLink(wiki: Wiki, l: Lang): string {
  if (wiki[l]) return articleUrl(l, wiki[l]!);
  const other: Lang = l === 'zh' ? 'en' : 'zh';
  return wiki[other] ? articleUrl(other, wiki[other]!) : `https://${HOST[l]}/`;
}
