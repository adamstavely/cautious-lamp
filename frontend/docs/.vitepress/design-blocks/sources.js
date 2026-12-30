/**
 * Citations. Anywhere in a page:
 *
 *   Body text needs 4.5:1.[^wcag]
 *
 *   [^wcag]: W3C, WCAG 2.2, "Understanding 1.4.3: Contrast (Minimum)".
 *     https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum
 *     {quoted, accessed 2026-12-19}
 *
 * Definitions are taken out before markdown-it reads the page (it would read
 * them as link references), and a "Sources" section is added at the end, or
 * after a "## Sources" heading if the page has one, so it shows in the table
 * of contents like any other section.
 */
import { esc } from './util.js';

const DEF = /^ {0,3}\[\^([\w-]+)\]:[ \t]*(.*(?:\n(?: {2,}|\t)[^\n]*)*)/gm;
export const PLACEHOLDER = '<!--md-sources-->';

/** Join wrapped lines; a URL broken after "/" is joined without a space */
const unwrap = (text) => text.split('\n').map((l) => l.trim()).reduce((acc, l) => (acc.endsWith('/') ? acc + l : acc ? `${acc} ${l}` : l), '');

export function parseSources(markdown, state) {
  const body = markdown.replace(DEF, (_, id, text) => {
    let t = unwrap(text);
    const meta = t.match(/\{([^}]*)\}\s*$/);
    if (meta) t = t.slice(0, meta.index).trim();
    const url = t.match(/https?:\/\/\S+/)?.[0]?.replace(/[.,)]$/, '');
    if (url) t = t.replace(url, '').replace(/\s+([.,])/g, '$1').trim().replace(/[.,]$/, '');
    // Numbered in the order they are listed, so the numbers match in every renderer
    state.sources.set(id, { id, title: t, url, meta: meta ? meta[1].split(',').map((s) => s.trim()).filter(Boolean) : [], number: state.sources.size + 1, refs: 0 });
    return '';
  });
  if (!state.sources.size) return body;
  if (/^##\s+Sources\s*$/im.test(body)) return body.replace(/^(##\s+Sources\s*)$/im, `$1\n\n${PLACEHOLDER}\n`);
  return `${body.trimEnd()}\n\n## Sources\n\n${PLACEHOLDER}\n`;
}

export function renderSources(state) {
  const list = [...state.sources.values()]
    .sort((a, b) => a.number - b.number)
    .map((s) => {
      const meta = s.meta.map((m) => m[0].toUpperCase() + m.slice(1)).join(' · ');
      const back = s.refs ? ` <a class="md-sources__back" href="#md-fnref-${esc(s.id)}-1" aria-label="Back to where source ${s.number} is cited">↩\uFE0E</a>` : '';
      const host = s.url ? new URL(s.url).hostname.replace(/^www\./, '') : '';
      return `<li id="md-fn-${esc(s.id)}"><span class="md-sources__title">${s.url ? `<a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>` : esc(s.title)}</span>${back}${host || meta ? `<span class="md-sources__meta">${[host, meta].filter(Boolean).map(esc).join(' · ')}</span>` : ''}</li>`;
    })
    .join('');
  return `<ol class="md-block md-sources">${list}</ol>`;
}
