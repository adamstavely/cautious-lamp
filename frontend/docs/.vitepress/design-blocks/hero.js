/**
 * The page hero, configured at the top of the Markdown file:
 *
 *   ::: hero
 *   eyebrow: Foundations · Guideline
 *   title: Colors
 *   description: Semantic colour tokens for every surface, text and state.
 *   spot: foundations/colors
 *   status: Stable
 *   badges: WCAG 2.2 AA
 *   updated: 2026-12-12
 *   owner: Design systems team
 *   reading-time: auto
 *   :::
 *
 * The block renders nothing in the text. plugin.js puts its settings in the
 * page's frontmatter as `hero`, and the theme's DocHero shows them above the
 * page, with the spot illustration and the blueprint grid. `reading-time: auto` counts the words of the page
 * (code left out) at 200 a minute; a number ("6") is used as written.
 */
import { settings } from './util.js';

// After any YAML frontmatter, the first thing on the page
const HERO = /^(---\r?\n[\s\S]*?\r?\n---[ \t]*\r?\n)?\s*:::[ \t]*hero[ \t]*\n([\s\S]*?)\n:::[ \t]*(?:\n|$)/;
const WORDS_PER_MINUTE = 200;

export function readingMinutes(markdown) {
  const prose = markdown
    .replace(/^(`{3,}|~{3,})[\s\S]*?^\1/gm, ' ') // code fences
    .replace(/<[^>]+>/g, ' ') // HTML
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // images
    .replace(/\]\([^)]*\)/g, ']') // link targets
    .replace(/^---\r?\n[\s\S]*?\r?\n---/, ' ') // frontmatter
    .replace(/^:::.*$/gm, ' ');
  const words = prose.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)?.length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

const list = (v) => (v ? v.split(/\s*,\s*/).filter(Boolean) : []);

/** Takes the hero block off the top of the page; returns [markdown without it, hero or null] */
export function parseHero(markdown) {
  const m = HERO.exec(markdown);
  if (!m) return [markdown, null];
  const s = settings(m[2]);
  const rest = (m[1] ?? '') + markdown.slice(m[0].length);
  const rt = s['reading-time'];
  const minutes = rt === 'auto' ? readingMinutes(rest) : rt && /^\d+$/.test(rt) ? Number(rt) : null;
  const hero = {
    eyebrow: s.eyebrow ?? '',
    title: s.title ?? '',
    description: s.description ?? '',
    spot: s.spot ?? '',
    status: s.status ?? '',
    badges: list(s.badges),
    updated: s.updated ?? '',
    owner: s.owner ?? '',
    readingMinutes: minutes,
    grid: s.grid !== 'off',
  };
  return [rest, hero];
}
