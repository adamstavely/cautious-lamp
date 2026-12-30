/** Small helpers shared by the block renderers. No DOM, so they run in tests and on the server. */

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** The same slug MarkdownViewer gives headings, so links between the two agree */
export const slug = (s) =>
  String(s ?? '')
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

/**
 * List items in a block body: "- text", "* text", "1. text" or "- [ ] text".
 * Lines indented under an item continue it.
 */
export function listItems(body) {
  const items = [];
  for (const line of String(body).split('\n')) {
    const m = line.match(/^\s{0,3}(?:[-*+]|\d+[.)])\s+(.*)$/);
    if (m) items.push(m[1]);
    else if (items.length && /^\s+\S/.test(line)) items[items.length - 1] += ' ' + line.trim();
  }
  return items;
}

/** "key: value" lines, as used by the fenced blocks (```tool, ```motion) */
export function settings(body) {
  const out = {};
  for (const line of String(body ?? '').split('\n')) {
    const m = line.match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/);
    if (m) out[m[1]] = m[2];
  }
  return out;
}

/** Markdown images, including titles that wrap onto the next line */
export function images(body) {
  // Alt text may hold one level of brackets: ![[Product]](…)
  const re = /!\[((?:[^[\]]|\[[^\]]*\])*)\]\(\s*(\S+?)(?:\s+"([\s\S]*?)")?\s*\)/g;
  return [...String(body).matchAll(re)].map(([, alt, src, title]) => ({
    alt: alt.trim(),
    src,
    title: title ? title.replace(/\s+/g, ' ').trim() : '',
  }));
}

/** A CSS reference for a token name: "accent" → var(--tc-accent), "app-cat-1" → var(--app-cat-1) */
export const ALIASES = { surface: 'surface-base', text: 'text-primary', border: 'border-default' };
export function tokenVar(name) {
  const n = ALIASES[name] ?? name;
  if (/^(#|rgb|hsl|oklch|oklab|color\()/i.test(n)) return n;
  return n.startsWith('app-') ? `var(--${n})` : `var(--tc-${n})`;
}

export const ICONS = {
  tip: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z"/>',
  note: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  caution: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
  danger: '<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>',
  accessibility: '<circle cx="12" cy="4.5" r="1.5"/><path d="M5 8h14M12 8v13M8 21l4-7 4 7"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  file: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  zoom: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
};
export const icon = (name, cls = 'md-icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] ?? ''}</svg>`;

/**
 * Raw HTML skips VitePress's own link and asset handling, so blocks do it:
 * site paths get the site's base ("/guidelines/"), and relative image paths
 * start with "./" so VitePress bundles the file.
 */
export const siteLink = (href, base = '/') => {
  if (!/^\/(?!\/)/.test(href)) return href;
  // The built pages are .html files, so a link works on any server
  const [, page, rest] = href.match(/^([^?#]*)(.*)$/);
  const file = /\/$|\.[a-z0-9]+$/i.test(page) ? page : `${page}.html`;
  return base.replace(/\/$/, '') + file + rest;
};
export const assetSrc = (src) => (/^([a-z]+:|\/|\.|#|data:)/i.test(src) ? src : `./${src}`);
