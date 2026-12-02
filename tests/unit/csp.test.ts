import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
const csp = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html)?.[1] ?? '';
const directive = (name: string): string[] => csp.split(';').map(d => d.trim().split(/\s+/)).find(d => d[0] === name)?.slice(1) ?? [];

describe('index.html Content-Security-Policy', () => {
  it('allows every inline script by its hash (editing the boot script means updating the hash)', () => {
    const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
    expect(inline.length).toBeGreaterThan(0);
    for (const s of inline) expect(directive('script-src')).toContain(`'sha256-${createHash('sha256').update(s).digest('base64')}'`);
  });

  it('lets the app reach only itself, Wikipedia/Wikimedia and the terrain tiles', () => {
    expect(directive('default-src')).toEqual(["'self'"]);
    expect(directive('connect-src')).toEqual(["'self'", 'https://zh.wikipedia.org', 'https://en.wikipedia.org', 'https://s3.amazonaws.com']);
    expect(directive('object-src')).toEqual(["'none'"]);
    expect(directive('script-src')).not.toContain("'unsafe-inline'");
    expect(directive('script-src')).not.toContain("'unsafe-eval'");
  });
});
