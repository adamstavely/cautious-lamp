/**
 * Looks pages up for ::: related cards (and ::: choose answers), at build
 * time, straight from the Markdown files: title, description and spot come
 * from the page's own ::: hero block, or its first "# heading".
 *
 *   resolvePage: pagesFrom(fileURLToPath(new URL('..', import.meta.url)))
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parseHero } from './hero.js';

export function pagesFrom(docsDir, { base = '/' } = {}) {
  const cache = new Map();
  return (link) => {
    let clean = link.replace(/[?#].*$/, '').replace(/\.(md|html)$/, '').replace(/\/$/, '/index');
    // The base ("/guidelines/") can be a folder of the site too: take it off only if the page isn't there
    if (!existsSync(path.join(docsDir, `${clean}.md`))) clean = clean.replace(new RegExp(`^${base.replace(/\/$/, '')}(?=/)`), '');
    if (cache.has(clean)) return cache.get(clean);
    const file = path.join(docsDir, `${clean}.md`);
    let page;
    if (existsSync(file)) {
      const src = readFileSync(file, 'utf8');
      const [rest, hero] = parseHero(src);
      const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const fmValue = (key) => fm.match(new RegExp(`^${key}:\\s*['"]?(.*?)['"]?\\s*$`, 'm'))?.[1];
      page = {
        title: hero?.title || fmValue('title') || rest.match(/^#\s+(.+)$/m)?.[1]?.trim(),
        description: hero?.description || fmValue('description'),
        spot: hero?.spot,
      };
    }
    cache.set(clean, page);
    return page;
  };
}
