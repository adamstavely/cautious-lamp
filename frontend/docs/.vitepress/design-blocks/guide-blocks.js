/**
 * Blocks for guideline pages: labelled screens, pickers, cards, scales and
 * terminal examples. blocks.js explains the shape of a block and the helper `h`.
 *
 * Nothing here writes a style attribute. A size that comes from the page (a
 * bar's length, a corner's radius) is drawn as SVG geometry, and colors are
 * token names that the browser resolves.
 */
import { esc, listItems, siteLink, tokenVar } from './util.js';

const icon = (name, cls = '') => `<AppIcon name="${esc(name)}" class="md-app-icon${cls ? ` ${cls}` : ''}" />`;

/** "### Title {icon}" sections → [{ title, icon, body }] */
export function sections(body) {
  return body.split(/^###\s+/m).slice(1).map((part) => {
    const [first, ...rest] = part.split('\n');
    const m = first.match(/^(.*?)\s*\{([\w-]+)\}\s*$/);
    return { title: (m ? m[1] : first).trim(), icon: m?.[2] ?? '', body: rest.join('\n').trim() };
  });
}
/** "a | b | c" list items or lines → [['a', 'b', 'c']] */
const cells = (row) => row.split('|').map((c) => c.trim());
const rowsOf = (body) => body.split('\n').filter((l) => l.trim()).map(cells);

/** "[Title](href) {spot}: description" */
export function pageItem(text) {
  const m = text.match(/^\[([^\]]+)\]\(([^)\s]+)\)\s*(?:\{([\w/-]+)\})?\s*(?::\s*(.*))?$/);
  return m ? { title: m[1], href: m[2], spot: m[3] ?? '', description: m[4] ?? '' } : null;
}

const pin = (n) => `<span class="md-pin" aria-hidden="true">${n}</span>`;

/** A color in both themes: a split chip, and values the browser fills in */
const colorPair = (token) =>
  `<span class="md-pair" data-md-color="${esc(tokenVar(token))}"><span class="md-pair__values"><span><span class="md-sr-only">Light: </span><span data-value-light></span></span><span><span class="md-sr-only">Dark: </span><span data-value-dark></span></span></span><span class="md-token__split" aria-hidden="true"><span data-scheme="light"></span><span data-scheme="dark"></span></span></span>`;
const colorValue = (token) => `<span data-md-color="${esc(tokenVar(token))}"><span class="md-swatch__chip md-sr-only" aria-hidden="true"></span><span data-value></span></span>`;

const level = (v) => (v >= 70 ? 'Strong' : v >= 40 ? 'Moderate' : 'Light');
const meter = (name, value) =>
  `<div class="md-level"><p><strong>${esc(name)}</strong><span>${level(value)}</span></p><svg viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect class="md-level__track" width="100" height="4" /><rect class="md-level__fill" width="${value}" height="4" /></svg></div>`;

/** Tabs whose panels are ready in the page; enhance.js switches them */
function tabs({ label, items, vertical, h }) {
  const id = h.uid('md-tabs');
  const list = items
    .map((it, i) => `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${it.icon ? icon(it.icon) : ''}<span>${esc(it.title)}</span></button>`)
    .join('');
  const panels = items.map((it, i) => `<div role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}" tabindex="0"${i ? ' hidden' : ''}>${it.html}</div>`).join('\n');
  return `<div class="md-block md-tabs${vertical ? ' md-tabs--side' : ''}" data-md-tabs><div role="tablist" aria-label="${esc(label)}"${vertical ? ' aria-orientation="vertical"' : ''}>${list}</div><div class="md-tabs__panels">${panels}</div></div>`;
}

/** Numbered rows: "1. Title {token}: text". Bulleted rows that start with a size ("- 8px: text") show it as a bar instead */
const numberedNotes = (body, h) =>
  listItems(body)
    .map((t, i) => {
      const m = t.match(/^([^:{]+?)\s*(?:\{([\w-]+)\})?\s*:\s+(.*)$/);
      const [title, token, text] = m ? [m[1], m[2], m[3]] : [t, '', ''];
      const px = /^\s*-/.test(body) && title.match(/^(\d+)px$/)?.[1];
      const mark = px ? `<svg class="md-notes__bar" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="${px}" height="24" rx="2" /></svg>` : pin(i + 1);
      return `<li>${mark}<div class="md-notes__text"><strong>${h.inline(title)}</strong>${text ? `<span>${h.inline(text)}</span>` : ''}</div>${token ? colorPair(token) : ''}</li>`;
    })
    .join('');

const STATUS_ICONS = { success: 'circle-check', warning: 'triangle-alert', danger: 'circle-x', info: 'info' };

export function guideContainers(options) {
  return {
    /** A picture (a component or a ```terminal) with numbered pins, and what each pin means */
    annotated(args, body, h) {
      const side = /^side\b/.test(args);
      const label = args.replace(/^side\b\s*/, '');
      const at = body.search(/^(?:\d+[.)]|- \d+px:)\s/m);
      const list = body[at] === '-' ? 'ul' : 'ol';
      const stage = at < 0 ? body : body.slice(0, at);
      return `<section class="md-block md-annotated${side ? ' md-annotated--side' : ''}" aria-label="${esc(label || 'Labelled example')}"><div class="md-annotated__stage">${h.block(stage.trim())}</div><${list} class="md-notes">${at < 0 ? '' : numberedNotes(body.slice(at), h)}</${list}></section>`;
    },

    tabs: (args, body, h) =>
      tabs({
        label: args || 'Views',
        h,
        items: sections(body).map((s) => ({ ...s, html: /^\d+[.)]\s/.test(s.body) ? `<ol class="md-notes">${numberedNotes(s.body, h)}</ol>` : h.block(s.body) })),
      }),

    /** Moments, each with an example message, how strongly to use each tone, and where it appears */
    'tone-picker': (args, body, h) =>
      tabs({
        label: args || 'Moments',
        vertical: true,
        h,
        items: sections(body).map((s) => {
          const text = [];
          const quote = [];
          const facts = [];
          for (const line of s.body.split('\n')) {
            if (/^>/.test(line)) quote.push(line.replace(/^>\s?/, ''));
            else if (/^[-*]\s/.test(line)) facts.push(line.replace(/^[-*]\s+/, '').split(/:\s*/));
            else if (line.trim()) text.push(line);
          }
          const isLevel = ([, v]) => /^\d+$/.test(v ?? '');
          const chips = facts.filter((f) => !isLevel(f)).map(([name, v = '']) => `<div class="md-moment__where"><p>${esc(name)}</p><ul>${v.split(/\s*,\s*/).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`);
          return {
            ...s,
            html: `<h3 class="md-moment__title">${esc(s.title)}</h3><p class="md-moment__text">${h.inline(text.join(' '))}</p><figure class="md-moment__example"><blockquote>${h.inline(quote.join(' '))}</blockquote><figcaption>Example</figcaption></figure><div class="md-moment__levels">${facts.filter(isLevel).map(([n, v]) => meter(n, Number(v))).join('')}</div>${chips.join('')}`,
          };
        }),
      }),

    /** Cards from "### Title {icon}" sections. "::: cards 3" sets the columns; "::: cards art" gives the icon a picture area */
    cards(args, body, h) {
      const art = /\bart\b/.test(args);
      const cols = args.match(/[2-4]/)?.[0] ?? '2';
      const items = sections(body)
        .map((s) => `<li class="md-card">${art && s.icon ? `<div class="md-card__art"><span>${icon(s.icon)}</span></div>` : ''}<div class="md-card__body"><h3>${!art && s.icon ? icon(s.icon) : ''}${h.inline(s.title)}</h3>${h.block(s.body)}</div></li>`)
        .join('');
      return `<ul class="md-block md-cards md-cards--${cols}">${items}</ul>`;
    },

    /** Rows that open: "### Title" and its answer */
    fold: (args, body, h) =>
      `<div class="md-block md-fold">${sections(body).map((s) => `<details><summary><span>${h.inline(s.title)}</span>${icon('chevron-down', 'md-fold__chevron')}</summary><div class="md-fold__body">${h.block(s.body)}</div></details>`).join('')}</div>`,

    /** One large figure and what it means: "::: stat 1 in 4 | adults …" */
    stat(args, body, h) {
      const [figure, caption = ''] = cells(args);
      return `<div class="md-block md-stat"><p class="md-stat__figure"><strong>${esc(figure)}</strong><span>${h.inline(caption)}</span></p><div class="md-stat__body">${h.block(body)}</div></div>`;
    },

    /** "- 4.5:1 | Normal text | Body text, labels" */
    numbers: (args, body, h) =>
      `<ul class="md-block md-numbers">${listItems(body).map(cells).map(([n, t, d = '']) => `<li><strong class="md-numbers__figure">${esc(n)}</strong><strong>${esc(t)}</strong><span>${h.inline(d)}</span></li>`).join('')}</ul>`,

    /** "- success | Report sent | Something worked": each status with its icon, its word and its colors */
    statuses: (args, body, h) =>
      `<ul class="md-block md-statuses">${listItems(body).map(cells).map(([tone, example, use]) => `<li><p class="md-statuses__example md-statuses__example--${esc(tone)}">${icon(STATUS_ICONS[tone] ?? 'info')}<span>${esc(example)}</span></p><div><strong>${esc(tone[0].toUpperCase() + tone.slice(1))}</strong><span>${h.inline(use)}</span><span class="md-statuses__value">${colorValue(`status-${tone}-fg`)} on ${colorValue(`status-${tone}-bg`)}</span></div></li>`).join('')}</ul>`,

    /** Keys as cards: "q | Quit | Always exits safely" */
    'key-cards': (args, body, h) => {
      const names = { '↑': 'Up arrow', '↓': 'Down arrow', '←': 'Left arrow', '→': 'Right arrow', '/': 'Slash', '?': 'Question mark' };
      const kbd = (k) => `<kbd>${names[k] ? `<span aria-hidden="true">${k}</span><span class="md-sr-only">${names[k]}</span>` : esc(k)}</kbd>`;
      return `<ul class="md-block md-keycards" aria-label="${esc(args || 'Keys')}">${rowsOf(body).map(([keys, name, text = '']) => `<li><p class="md-keycards__keys">${keys.split(/\s+/).map(kbd).join(' ')}</p><strong>${esc(name)}</strong><span>${h.inline(text)}</span></li>`).join('')}</ul>`;
    },

    /** A compact index of pages, in columns */
    'page-list': (args, body) =>
      `<ul class="md-block md-pagelist"${args ? ` aria-label="${esc(args)}"` : ''}>${listItems(body)
        .map(pageItem)
        .filter(Boolean)
        .map((p) => `<li><a href="${esc(siteLink(p.href, options.base))}"><span>${esc(p.title)}</span>${icon('arrow-right')}</a></li>`)
        .join('')}</ul>`,
  };
}

const TERM = { ok: 'ok', err: 'err', warn: 'warn', dim: 'dim', path: 'path', sel: 'sel' };

export function guideFences() {
  return {
    /** Terminal output. {ok|text} {err|…} {warn|…} {dim|…} {path|…} color it, {sel|…} is the selected row, {#1} is a pin */
    terminal(args, body) {
      const html = esc(body)
        .replace(/\{(\w+)\|([^}\n]*)\}/g, (all, kind, text) => (TERM[kind] ? `<span class="md-term-${TERM[kind]}">${text}</span>` : all))
        .replace(/[ \t]*\{#(\d+)\}/g, (_, n) => pin(n));
      const title = args || 'Terminal';
      return `<figure class="md-block md-terminal"><figcaption><span class="md-terminal__dots" aria-hidden="true"><i></i><i></i><i></i></span>${esc(title)}</figcaption><pre v-pre tabindex="0" role="group" aria-label="${esc(title)}">${html}</pre></figure>`;
    },

    /** "xl | 24 / 32 | Token library | Page titles": each size as itself */
    'type-scale': (args, body) =>
      `<ul class="md-block md-typescale">${rowsOf(body).map(([name, size, sample, use]) => `<li><code>${esc(name)}</code><span class="md-typescale__sample md-type--${esc(name)}">${name === '2xs' ? `<span class="md-badge md-badge--success">${esc(sample)}</span>` : esc(sample)}</span><span class="md-typescale__size">${esc(size)}</span><span class="md-typescale__use">${esc(use)}</span></li>`).join('')}</ul>`,

    /** "Regular | 400 | Body text" */
    'type-weights': (args, body) =>
      `<ul class="md-block md-weights">${rowsOf(body).map(([name, weight, use]) => `<li><span class="md-weights__sample md-weight--${esc(weight)}" aria-hidden="true">Aa</span><strong>${esc(name)} <span>${esc(weight)}</span></strong><span>${esc(use)}</span></li>`).join('')}</ul>`,

    /** The typeface at display size, and what it's for */
    typeface: (args, body, h) =>
      `<div class="md-block md-typeface"><div class="md-typeface__sample"><p class="md-typeface__name">${esc(args || 'Inter')}</p><p aria-hidden="true">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789</p></div><div class="md-typeface__text">${h.block(body)}</div></div>`,

    /** "Small | app-shadow-sm | Cards, panels": each level in both themes, with its live value */
    'shadow-levels'(args, body) {
      const rows = rowsOf(body);
      const stage = (scheme) => `<div class="md-shadows__stage" data-scheme="${scheme}"><p>${scheme === 'light' ? 'Light' : 'Dark'}</p><ul>${rows.map(([name, token]) => `<li data-md-shadow="${esc(tokenVar(token))}">${esc(name)}</li>`).join('')}</ul></div>`;
      return `<div class="md-block md-shadows"><div class="md-shadows__stages">${stage('light')}${stage('dark')}</div><ul class="md-shadows__notes">${rows.map(([name, token, use]) => `<li><strong>${esc(name)}</strong><span>${esc(use)}</span><code>--${esc(token)}</code><span class="md-shadows__value" data-md-shadow-value="${esc(tokenVar(token))}"></span></li>`).join('')}</ul></div>`;
    },

    /** Names from back to front, one per line */
    layers: (args, body) =>
      `<div class="md-block md-layers"><span class="md-layers__end">Back</span><ol>${rowsOf(body).map(([name]) => `<li><span aria-hidden="true"></span>${esc(name)}</li>`).join('')}</ol><span class="md-layers__end md-layers__end--front">Front</span></div>`,

    /** "4 | 16 | Between cards": each step at its real size */
    'space-scale': (args, body) =>
      `<ul class="md-block md-spacescale">${rowsOf(body).map(([step, px, use]) => `<li><svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect width="${Number(px)}" height="${Number(px)}" y="${48 - Number(px)}" rx="2" /></svg><strong>${esc(px)}px <span>step ${esc(step)}</span></strong><span>${esc(use)}</span></li>`).join('')}</ul>`,

    /** "6px | Buttons": the corner enlarged. "Fully round" is a circle */
    corners: (args, body) =>
      `<ul class="md-block md-corners">${rowsOf(body)
        .map(([size, use]) => {
          const px = parseInt(size, 10);
          return `<li><svg viewBox="0 0 120 84" aria-hidden="true" focusable="false"><rect x="1" y="1" width="240" height="168" rx="${Number.isNaN(px) ? 84 : px * 2.4}" /></svg><strong>${esc(size)}</strong><span>${esc(use)}</span></li>`;
        })
        .join('')}</ul>`,
  };
}
