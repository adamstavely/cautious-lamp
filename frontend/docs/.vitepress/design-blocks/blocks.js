/**
 * Every block's HTML. plugin.js finds the blocks in a page and calls these.
 * VitePress compiles the result as a Vue template, so kit components written
 * in a preview (<UiButton>) render for real, at build time.
 *
 * A block gets its settings, its raw body, and a helper `h` from the plugin:
 *
 *   h.inline(text)     Markdown → HTML, inline only
 *   h.block(text)      Markdown → HTML: paragraphs, lists, fences…
 *   h.code(text, lang) a code block, highlighted the way VitePress highlights any fence
 *   h.uid(prefix)      an id unique within the page
 *
 * Container blocks:  ::: name settings ↵ body ↵ :::
 * Fenced blocks:     ```name settings ↵ body ↵ ```
 */
import { pageItem } from './guide-blocks.js';
import { esc, slug, listItems, images, settings, tokenVar, icon, siteLink, assetSrc } from './util.js';

// ---- Shared pieces --------------------------------------------------------

export const CALLOUTS = {
  tip: { title: 'Tip', icon: 'tip' },
  note: { title: 'Note', icon: 'note' },
  info: { title: 'Note', icon: 'note', tone: 'note' },
  caution: { title: 'Caution', icon: 'caution' },
  warning: { title: 'Caution', icon: 'caution', tone: 'caution' },
  danger: { title: 'Important', icon: 'danger' },
  accessibility: { title: 'Accessibility', icon: 'accessibility' },
};

/** "[Label](href) rest" → { label, href, rest } */
const linkItem = (text) => {
  const m = text.match(/^\[([^\]]+)\]\(([^)\s]+)\)\s*(.*)$/);
  return m ? { label: m[1], href: m[2], rest: m[3] } : { label: text, href: '', rest: '' };
};

const KEY_NAMES = { left: ['←', 'Left arrow'], right: ['→', 'Right arrow'], up: ['↑', 'Up arrow'], down: ['↓', 'Down arrow'] };
const kbd = (k) => {
  const named = KEY_NAMES[k.toLowerCase()];
  return named ? `<kbd aria-label="${named[1]}">${named[0]}</kbd>` : `<kbd>${esc(k)}</kbd>`;
};
const keyCombo = (s) =>
  s.trim().split(/\s+/).map((combo) => combo.split('+').map(kbd).join('<span class="md-keys__plus">+</span>')).join(' ');

function fileKind(href) {
  if (/^figma:|figma\.com/.test(href)) return { kind: 'Figma file', action: 'Open in Figma', icon: 'file', tone: 'violet' };
  const ext = href.split(/[?#]/)[0].split('.').pop().toLowerCase();
  const known = { zip: 'ZIP', pdf: 'PDF', svg: 'SVG', png: 'PNG', sketch: 'Sketch file', json: 'JSON' };
  return { kind: known[ext] ?? 'File', action: 'Download', icon: 'download', tone: 'accent', download: true };
}

const copyButton = (text, label) =>
  `<button type="button" class="md-copy md-copy--icon" data-copy-text="${esc(text)}" aria-label="Copy ${esc(label ?? text)}">${icon('copy')}</button>`;

/** Token groups for ```tokens <group>; a fence body can list its own instead */
export const TOKEN_GROUPS = {
  radius: ['radius-md', 'radius-lg', 'radius-xl', 'radius-2xl', 'radius-full'],
  shadow: ['shadow-control', 'shadow-raised', 'shadow-overlay'],
  accent: ['accent', 'accent-hover', 'accent-text', 'accent-subtle'],
  text: ['text-strong', 'text-primary', 'text-secondary', 'text-muted'],
  status: ['status-success-fg', 'status-warning-fg', 'status-danger-fg', 'status-info-fg'],
  surface: ['surface-base', 'surface-raised', 'surface-sunken', 'surface-overlay'],
  chart: ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6'],
};
const kindOf = (name) => (/radius/.test(name) ? 'radius' : /^shadow/.test(name) ? 'shadow' : 'color');

/** A preview's source goes into the page as is: VitePress compiles it with the kit components */
const previewMount = (source) => `<div class="md-preview__mount">${source}</div>`;

// ---- Container blocks -----------------------------------------------------

export function containerBlocks(options) {
  const link = (href) => siteLink(href, options.base);
  const blocks = {
    steps: (args, body, h) =>
      `<ol class="md-block md-steps">${listItems(body).map((t, i) => `<li><span class="md-steps__num" aria-hidden="true">${i + 1}</span><div>${h.inline(t)}</div></li>`).join('')}</ol>`,

    'key-points': (args, body, h) =>
      `<section class="md-block md-kp" aria-label="${esc(args || 'Key points')}"><p class="md-kp__title">${icon('bulb')}<span>${esc(args || 'Key points')}</span></p><ul>${listItems(body).map((t) => `<li>${h.inline(t)}</li>`).join('')}</ul></section>`,

    checklist(args, body, h) {
      const title = args || 'Checklist';
      const id = h.uid('md-check');
      const items = listItems(body).map((t) => t.match(/^\[([ xX])\]\s*(.*)$/) ?? [null, ' ', t]);
      const lis = items.map(([, c, t], i) => `<li><label><input type="checkbox" data-index="${i}"${c.trim() ? ' checked' : ''}><span>${h.inline(t)}</span></label></li>`).join('');
      return `<section class="md-block md-checklist" data-md-checklist="${esc(slug(title))}" aria-labelledby="${id}">
<div class="md-checklist__head"><p class="md-checklist__title" id="${id}">${esc(title)}</p><span class="md-checklist__count" data-count aria-live="polite">0 of ${items.length}</span></div>
<div class="md-checklist__bar" aria-hidden="true"><span></span></div>
<ul>${lis}</ul>
<p class="md-checklist__foot">Saved on this browser · <button type="button" data-reset>Reset</button></p></section>`;
    },

    faq(args, body, h) {
      const title = args || 'Common questions';
      const items = body.split(/^###\s+/m).slice(1).map((part) => {
        const [first, ...rest] = part.split('\n');
        const m = first.match(/^(.*?)\s*\{([\w-]+)\}\s*$/);
        return { question: (m ? m[1] : first).trim(), topic: m ? m[2] : '', answer: rest.join('\n') };
      });
      const html = items
        .map((it) => {
          const id = `q-${slug(it.question)}`;
          const topic = it.topic ? `<span class="md-faq__topic">${esc(it.topic.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()))}</span>` : '';
          return `<details class="md-faq__item" id="${id}"><summary><span class="md-faq__q" aria-hidden="true">Q</span><span class="md-faq__question">${h.inline(it.question)}</span>${topic}${icon('chevron', 'md-icon md-faq__chevron')}</summary>
<div class="md-faq__answer">${h.block(it.answer)}
<p class="md-faq__meta"><span data-vote-area>Did this answer it? <button type="button" data-vote="yes">Yes</button> <button type="button" data-vote="no">No</button></span><a href="#${id}" data-copy-link>Copy link</a></p></div></details>`;
        })
        .join('\n');
      const ask = options.askLink ? `<p class="md-faq__foot"><span>Question not here?</span><a href="${esc(link(options.askLink.href))}">${esc(options.askLink.label)} →</a></p>` : '';
      return `<section class="md-block md-faq" aria-label="${esc(title)}" data-md-faq>
<div class="md-faq__head"><p class="md-faq__title">${esc(title)} <span class="md-faq__count">${items.length}</span></p><button type="button" data-expand aria-expanded="false">Expand all</button></div>
${html}${ask}</section>`;
    },

    choose(args, body, h) {
      const lis = listItems(body)
        .map((t) => {
          const [when, target = ''] = t.split(/\s*->\s*/);
          const l = linkItem(target.trim());
          const href = l.href || options.resolveTitle?.(l.label) || '';
          const inner = `<span class="md-choose__when">${h.inline(when)}</span><span class="md-choose__arrow" aria-hidden="true">→</span><span class="md-choose__use">${esc(l.label)}</span>`;
          return `<li>${href ? `<a href="${esc(link(href))}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
        })
        .join('');
      return `<section class="md-block md-choose" aria-label="${esc(args || 'Which one to use')}">${args ? `<p class="md-choose__question">${esc(args)}</p>` : ''}<ul>${lis}</ul></section>`;
    },

    keys(args, body, h) {
      const rows = body.split('\n').filter((l) => l.trim()).map((l) => l.split('|').map((c) => c.trim()));
      const hasWhen = rows.some((r) => r[2]);
      const trs = rows
        .map(([keys, action = '', when = '']) => `<tr><td class="md-keys__keys">${keyCombo(keys)}</td><td>${h.inline(action)}</td>${hasWhen ? `<td class="md-keys__when">${esc(when || 'Always')}</td>` : ''}</tr>`)
        .join('');
      return `<table class="md-block md-keys"><caption class="md-sr-only">${esc(args || 'Keyboard')}</caption><thead><tr><th scope="col">Key</th><th scope="col">Action</th>${hasWhen ? '<th scope="col">When</th>' : ''}</tr></thead><tbody>${trs}</tbody></table>`;
    },

    // "::: related" is a row of cards. "::: related aside" goes in the side nav, under
    // "On this page"; narrower screens have no side nav, so they get the cards at the end.
    related(args, body, h) {
      const aside = /^aside\b/.test(args);
      const label = args.replace(/^aside\b\s*/, '');
      const pages = listItems(body).map((t) => {
        const own = pageItem(t) ?? { href: t.trim() };
        const page = options.resolvePage?.(own.href) ?? {};
        return {
          href: link(own.href),
          title: own.title || page.title || own.href.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || own.href,
          description: own.description || page.description || '',
          spot: own.spot || page.spot || '',
        };
      });
      if (aside) h.relate(pages.map(({ href, title }) => ({ href, title })));
      const cards = pages
        .map((p) => {
          const art = p.spot ? `<span class="md-related__art"><DocSpot name="${esc(p.spot)}" /></span>` : '<span class="md-related__art md-related__art--plain" aria-hidden="true"></span>';
          return `<li><a class="md-related__card" href="${esc(p.href)}">${art}<span class="md-related__title">${esc(p.title)} <span aria-hidden="true">→</span></span>${p.description ? `<span class="md-related__desc">${esc(p.description)}</span>` : ''}</a></li>`;
        })
        .join('');
      const nav = `<nav class="md-block md-related" aria-label="${esc(label || 'Related pages')}"><ul>${cards}</ul></nav>`;
      return aside ? `<div class="md-related-end"><h2>Related</h2>${nav}</div>` : nav;
    },

    downloads(args, body) {
      const cards = listItems(body)
        .map((t) => {
          const it = linkItem(t);
          const k = fileKind(it.href);
          const meta = [k.kind, it.rest.replace(/^\{|\}$/g, '').trim()].filter(Boolean).join(' · ');
          return `<li><a class="md-download" href="${esc(/^[a-z]+:/i.test(it.href) ? it.href : link(assetSrc(it.href)))}"${k.download ? ' download' : ''}><span class="md-download__icon md-download__icon--${k.tone}">${icon(k.icon)}</span><span class="md-download__text"><span class="md-download__name">${esc(it.label)}</span><span class="md-download__meta">${esc(meta)}</span><span class="md-download__action">${k.action} <span aria-hidden="true">→</span></span></span></a></li>`;
        })
        .join('');
      return `<ul class="md-block md-downloads" aria-label="${esc(args || 'Downloads')}">${cards}</ul>`;
    },

    'in-the-wild': (args, body) =>
      `<div class="md-block md-wild">${images(body)
        .map((im) => `<figure><img src="${esc(assetSrc(im.src))}" alt="${esc(im.title ? `${im.alt}: ${im.title}` : im.alt)}" loading="lazy"><figcaption><span class="md-wild__product">${esc(im.alt)}</span>${im.title ? `<span class="md-wild__note"><span aria-hidden="true">✓</span> ${esc(im.title)}</span>` : ''}</figcaption></figure>`)
        .join('')}</div>`,

    'before-after'(args, body) {
      const [before, after] = images(body);
      if (!before || !after) return '<p class="md-block md-error">::: before-after needs two images.</p>';
      return `<figure class="md-block md-ba" data-md-ba>
<div class="md-ba__stage"><img class="md-ba__after" src="${esc(assetSrc(after.src))}" alt="${esc(after.alt)}"><div class="md-ba__before"><img src="${esc(assetSrc(before.src))}" alt="${esc(before.alt)}"></div><span class="md-ba__divider" aria-hidden="true"></span><span class="md-ba__tag md-ba__tag--before" aria-hidden="true">Before</span><span class="md-ba__tag md-ba__tag--after" aria-hidden="true">After</span></div>
<label class="md-ba__control"><span>Before</span><input type="range" min="0" max="100" value="50" aria-label="Show more of before or after"><span>After</span></label>${args ? `\n<figcaption>${esc(args)}</figcaption>` : ''}</figure>`;
    },

    'code-tabs'(args, body, h) {
      const LABELS = { vue: 'Vue', react: 'React', jsx: 'React', tsx: 'React', html: 'HTML', js: 'JavaScript', ts: 'TypeScript', css: 'CSS', bash: 'Shell', sh: 'Shell', json: 'JSON' };
      const fences = [...body.matchAll(/^(`{3,}|~{3,})([\w-]*)[^\n]*\n([\s\S]*?)\n\1[ \t]*$/gm)].map(([, , lang, code]) => ({ lang: lang || 'text', code }));
      const n = h.uid('md-ct');
      const tabs = fences.map((f, i) => `<button type="button" role="tab" id="${n}-t${i}" aria-controls="${n}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-lang="${esc(f.lang)}">${esc(LABELS[f.lang] ?? f.lang)}</button>`).join('');
      const panels = fences.map((f, i) => `<div role="tabpanel" id="${n}-p${i}" aria-labelledby="${n}-t${i}" data-lang="${esc(f.lang)}"${i ? ' hidden' : ''}>${h.code(f.code, f.lang)}</div>`).join('');
      return `<div class="md-block md-codetabs" data-md-codetabs><div class="md-codetabs__bar"><div role="tablist" aria-label="${esc(args || 'Code')}">${tabs}</div><button type="button" class="md-copy" data-copy>${icon('copy')}<span>Copy</span></button></div>${panels}</div>`;
    },

    anatomy(args, body, h) {
      const fence = body.match(/^(`{3,})preview[^\n]*\n([\s\S]*?)\n\1[ \t]*$/m);
      const source = fence ? fence[2] : options.previews?.[args] ?? '';
      const parts = listItems(fence ? body.replace(fence[0], '') : body).map((t) => {
        // "Name: description", or "Name {css selector}: description" to point at
        // an element inside a component that can't carry data-part itself
        const m = t.match(/^([^:{]+?)\s*(?:\{([^}]+)\})?\s*(?::\s*(.*))?$/);
        return { name: (m ? m[1] : t).trim(), selector: m?.[2]?.trim() ?? '', desc: m?.[3] ?? '' };
      });
      const lis = parts.map((p, i) => `<li data-part="${esc(slug(p.name))}"${p.selector ? ` data-selector="${esc(p.selector)}"` : ''}><span class="md-num" aria-hidden="true">${i + 1}</span><span><strong>${esc(p.name)}</strong>${p.desc ? `<span class="md-anatomy__desc">${h.inline(p.desc)}</span>` : ''}</span></li>`).join('');
      return `<figure class="md-block md-anatomy" data-md-anatomy aria-label="Anatomy${args ? ` of ${esc(args)}` : ''}"><div class="md-anatomy__stage">${source ? `<div class="md-anatomy__subject">${previewMount(source)}</div>` : ''}</div><ol class="md-anatomy__parts">${lis}</ol></figure>`;
    },
  };

  for (const [name, c] of Object.entries(CALLOUTS)) {
    const tone = c.tone ?? name;
    blocks[name] = (args, body, h) =>
      `<aside class="md-block md-callout md-callout--${tone}" aria-label="${esc(c.title)}"><p class="md-callout__title">${icon(c.icon)}<span>${esc(args || c.title)}</span></p><div class="md-callout__body">${h.block(body)}</div></aside>`;
  }
  return blocks;
}

/** Consecutive ::: do and ::: dont sit side by side as one row */
export const RULE_NAMES = ['do', 'dont'];
export function renderRules(members, h) {
  const cards = members
    .map(({ name, args, body }) => {
      const isDo = name === 'do';
      return `<figure class="md-rule md-rule--${isDo ? 'do' : 'dont'}"><figcaption class="md-rule__label"><span aria-hidden="true">${isDo ? '✓' : '✕'}</span> ${isDo ? 'Do' : 'Don’t'}${args ? `<span class="md-rule__title">${esc(args)}</span>` : ''}</figcaption><div class="md-rule__body">${h.block(body)}</div></figure>`;
    })
    .join('');
  return `<div class="md-block md-rules md-rules--${members.length}">${cards}</div>`;
}

// ---- Fenced blocks ----------------------------------------------------------

function diffMiddle(a, b) {
  let start = 0;
  while (start < a.length && a[start] === b[start]) start++;
  let end = 0;
  while (end < a.length - start && end < b.length - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end++;
  return [start, end];
}
const mark = (s, [start, end]) =>
  esc(s.slice(0, start)) + (s.length - end > start ? `<mark>${esc(s.slice(start, s.length - end))}</mark>` : '') + esc(s.slice(s.length - end));

export function fenceBlocks(options) {
  const groups = { ...TOKEN_GROUPS, ...options.tokenGroups };
  return {
    swatches(args, body) {
      const items = body.split(/\s+/).filter(Boolean)
        .map((n) => `<li data-md-color="${esc(tokenVar(n))}"><span class="md-swatch__chip" aria-hidden="true"></span><span class="md-swatch__text"><code>${esc(n)}</code><span class="md-swatch__value" data-value></span></span>${copyButton(n)}</li>`)
        .join('');
      return `<ul class="md-block md-swatches" aria-label="Colour tokens">${items}</ul>`;
    },

    tokens(args, body) {
      const listed = body.split(/\s+/).filter(Boolean);
      const names = listed.length ? listed : groups[args] ?? [];
      if (!names.length) return `<p class="md-block md-error">No tokens for “${esc(args)}”. Name a group (${Object.keys(groups).join(', ')}) or list tokens in the fence.</p>`;
      const kind = kindOf(names[0]);
      const caption = `${args ? args[0].toUpperCase() + args.slice(1) : 'Design'} tokens`;
      if (kind === 'color') {
        const against = options.contrastAgainst ?? 'surface-base';
        const rows = names
          .map((n) => `<tr data-md-color="${esc(tokenVar(n))}" data-against="${esc(tokenVar(against))}"><td><span class="md-token__split" aria-hidden="true"><span data-scheme="light"></span><span data-scheme="dark"></span></span></td><th scope="row"><code>${esc(n)}</code></th><td class="md-token__value" data-value-light></td><td class="md-token__value" data-value-dark></td><td class="md-token__ratio" data-ratio></td><td>${copyButton(n)}</td></tr>`)
          .join('');
        return `<table class="md-block md-tokens md-tokens--color"><caption class="md-sr-only">${esc(caption)}</caption><thead><tr><th scope="col"><span class="md-sr-only">Swatch</span></th><th scope="col">Token</th><th scope="col">Light</th><th scope="col">Dark</th><th scope="col">Contrast on ${esc(against)}<span class="md-sr-only">, light then dark</span></th><th scope="col"><span class="md-sr-only">Copy</span></th></tr></thead><tbody>${rows}</tbody></table>`;
      }
      const rows = names
        .map((n) => `<tr data-md-${kind}="${esc(tokenVar(n))}"><td><span class="md-token__sample md-token__sample--${kind}" aria-hidden="true"></span></td><th scope="row"><code>${esc(n)}</code></th><td class="md-token__value" data-value></td><td>${copyButton(n)}</td></tr>`)
        .join('');
      return `<table class="md-block md-tokens md-tokens--${kind}"><caption class="md-sr-only">${esc(caption)}</caption><thead><tr><th scope="col">Preview</th><th scope="col">Token</th><th scope="col">Value</th><th scope="col"><span class="md-sr-only">Copy</span></th></tr></thead><tbody>${rows}</tbody></table>`;
    },

    preview(args, body, h) {
      const src = body.trim();
      const stage = (scheme) => `<div class="md-preview__stage" data-scheme="${scheme}"><span class="md-preview__scheme">${scheme === 'light' ? 'Light' : 'Dark'}</span>${previewMount(src)}</div>`;
      return `<div class="md-block md-preview"><div class="md-preview__stages">${args === 'single' ? stage('light') : stage('light') + stage('dark')}</div><details class="md-preview__code"><summary>Show code</summary><div class="md-preview__codebar"><button type="button" class="md-copy" data-copy-text="${esc(src)}">${icon('copy')}<span>Copy</span></button></div>${h.code(src, 'vue')}</details></div>`;
    },

    tool(args, body) {
      const [name] = args.split(/\s+/);
      const s = settings(body);
      if (name !== 'contrast-checker') return `<p class="md-block md-error">Unknown tool “${esc(name)}”.</p>`;
      const link = options.toolLinks?.['contrast-checker'] && siteLink(options.toolLinks['contrast-checker'], options.base);
      return `<section class="md-block md-tool md-contrast" data-md-contrast aria-label="Contrast checker">
<div class="md-contrast__controls">
<label><span>Text</span><span class="md-contrast__chip" data-chip="fg" aria-hidden="true"></span><input type="text" value="${esc(s.text || 'text-primary')}" data-input="text" spellcheck="false" autocomplete="off"></label>
<label><span>Background</span><span class="md-contrast__chip" data-chip="bg" aria-hidden="true"></span><input type="text" value="${esc(s.background || 'surface-base')}" data-input="bg" spellcheck="false" autocomplete="off"></label>
<div class="md-contrast__scheme" role="radiogroup" aria-label="Theme"><button type="button" role="radio" aria-checked="true" data-scheme="light">Light</button><button type="button" role="radio" aria-checked="false" data-scheme="dark">Dark</button></div>
</div>
<div class="md-contrast__result" data-stage data-scheme="light"><div class="md-contrast__sample"><p class="md-contrast__body">Body text at 16px</p><p class="md-contrast__large">Large text at 24px</p></div>
<div class="md-contrast__score" aria-live="polite"><span class="md-contrast__ratio" data-ratio>–</span><span class="md-contrast__badges" data-badges></span></div></div>
<p class="md-contrast__hint">Type a token name (accent-text) or a colour (#2f5ea8).${link ? ` <a href="${esc(link)}">Open the full contrast checker →</a>` : ''}</p></section>`;
    },

    motion(args, body) {
      const preset = args.split(/\s+/)[0] || 'fade-in';
      const s = settings(body);
      const duration = s.duration || '200ms';
      const easing = s.easing || 'ease-out';
      return `<figure class="md-block md-motion" data-md-motion data-duration="${esc(duration)}" data-easing="${esc(easing)}">
<div class="md-motion__stage"><div class="md-motion__demo md-motion__demo--${esc(preset)}" aria-hidden="true"><span></span><span></span></div></div>
<figcaption class="md-motion__bar"><button type="button" class="md-motion__toggle" data-toggle aria-pressed="false">${icon('pause')}<span>Pause</span></button><span class="md-motion__name">${esc(s.label || preset.replace(/-/g, ' '))}</span><code>${esc(duration)}</code><code>${esc(easing)}</code></figcaption></figure>`;
    },

    migrate(args, body) {
      const m = args.match(/^(\S+)?\s*(?:"([^"]*)")?/) ?? [];
      const [version, title] = [m[1] ?? '', m[2] ?? ''];
      const lines = body.split('\n');
      const notes = lines.filter((l) => l.startsWith('>')).map((l) => l.replace(/^>\s?/, ''));
      const code = lines.filter((l) => /^[-+ ]/.test(l));
      const out = [];
      for (let i = 0; i < code.length; i++) {
        const [line, next] = [code[i], code[i + 1]];
        if (line.startsWith('-') && next?.startsWith('+')) {
          const range = diffMiddle(line.slice(1).trim(), next.slice(1).trim());
          out.push(['del', mark(line.slice(1).trim(), range)], ['ins', mark(next.slice(1).trim(), range)]);
          i++;
        } else out.push([line[0] === '-' ? 'del' : line[0] === '+' ? 'ins' : 'ctx', esc(line.slice(1).trim())]);
      }
      const rows = out
        .map(([kind, html]) => `<div class="md-migrate__line md-migrate__line--${kind}"><span class="md-migrate__sign" aria-hidden="true">${kind === 'del' ? '−' : kind === 'ins' ? '+' : ' '}</span><span class="md-sr-only">${kind === 'del' ? 'Remove: ' : kind === 'ins' ? 'Add: ' : ''}</span><code v-pre>${html}</code></div>`)
        .join('');
      const newCode = code.filter((l) => !l.startsWith('-')).map((l) => l.slice(1).trim()).join('\n');
      return `<section class="md-block md-migrate" aria-label="Migration${title ? `: ${esc(title)}` : ''}">
<p class="md-migrate__head"><span class="md-badge md-badge--warning">Breaking${version ? ` · ${esc(version)}` : ''}</span><span class="md-migrate__title">${esc(title)}</span></p>
<div class="md-migrate__code">${rows}</div>
<p class="md-migrate__foot">${icon('info')}<span>${notes.map(esc).join(' ')}</span><button type="button" class="md-copy" data-copy-text="${esc(newCode)}"><span>Copy new code</span></button></p></section>`;
    },
  };
}

// ---- Inline -----------------------------------------------------------------

export const INLINE = {
  term: /^\[\[([^\]|\n]+)(?:\|([^\]\n]+))?\]\]/,
  badge: /^:(badge|since|deprecated)\[([^\]\n]*)\]/,
  footnote: /^\[\^([\w-]+)\]/,
};

export function renderTerm(term, text, options, state, uid) {
  const glossary = options.glossary ?? {};
  const key = Object.keys(glossary).find((k) => k.toLowerCase() === term.toLowerCase());
  if (!key) {
    state.warnings.push(`Glossary has no “${term}”`);
    return esc(text);
  }
  const entry = glossary[key];
  const def = typeof entry === 'string' ? { definition: entry } : entry;
  const id = uid('md-term');
  const raw = def.href ?? (options.glossaryPath ? `${options.glossaryPath}#${slug(key)}` : '');
  const href = raw && siteLink(raw, options.base);
  const open = href ? `<a href="${esc(href)}" class="md-term__word" aria-describedby="${id}">` : `<button type="button" class="md-term__word" aria-describedby="${id}">`;
  return `<span class="md-term" data-md-term>${open}${esc(text)}${href ? '</a>' : '</button>'}<span role="tooltip" id="${id}" class="md-term__tip"><strong>${esc(def.term ?? key)}</strong> ${esc(def.definition)}</span></span>`;
}

const BADGE_TONES = { beta: 'violet', experimental: 'violet', alpha: 'violet', new: 'accent', stable: 'success', deprecated: 'warning' };
export function renderBadge(kind, value) {
  if (kind === 'since') return `<span class="md-badge md-badge--accent">New in ${esc(value)}</span>`;
  if (kind === 'deprecated') return `<span class="md-badge md-badge--warning">Deprecated</span>${value ? ` <span class="md-deprecated">${esc(value)}</span>` : ''}`;
  return `<span class="md-badge md-badge--${BADGE_TONES[value.toLowerCase()] ?? 'neutral'}">${esc(value)}</span>`;
}

export function renderFootnote(id, state) {
  const source = state.sources.get(id);
  const ref = `md-fnref-${id}-${++source.refs}`;
  return `<sup class="md-fn"><a href="#md-fn-${esc(id)}" id="${ref}" aria-label="Source ${source.number}">[${source.number}]</a></sup>`;
}

/** `img` is the <img> VitePress rendered, so its asset handling is kept */
export function renderFigure(img, alt, caption) {
  return `<figure class="md-block md-figure"><button type="button" class="md-figure__zoom" data-md-zoom aria-label="Enlarge: ${esc(alt || caption)}">${img}${icon('zoom', 'md-icon md-figure__icon')}</button><figcaption>${esc(caption)}</figcaption></figure>`;
}

/** A captioned image alone in a paragraph: the figure replaces the paragraph */
export const unwrapFigures = (html) => html.replace(/<p>\s*(<figure class="md-block md-figure">[\s\S]*?<\/figure>)\s*<\/p>/g, '$1');

/** Per-page state; the adapters make a fresh one for every page */
export const newState = () => ({ sources: new Map(), warnings: [], hero: null, related: [], ids: 0 });
