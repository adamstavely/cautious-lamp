#!/usr/bin/env node
/**
 * Draws the dashboard guidance illustrations (public/svgs/data-viz/**) and the two
 * spot illustrations for the dashboard process and tradeoffs pages.
 *
 *   node scripts/build-dashboard-illustrations.mjs
 *
 * Every picture is built from the same pattern glyphs, so a glyph changed here
 * changes its icon, its group figure, the process stages and the cheatsheet together.
 * The colours are the Trench Coat spot illustration palette, written as
 * light-dark() pairs so the figures follow the app's theme when MarkdownViewer
 * inlines them. MarkdownViewer replaces the <svg> class, so the styles hang off
 * dv-* classes on the shapes, never off the <svg> element.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public/svgs/data-viz');
const spotDir = join(root, 'src/assets/illustrations/spot/foundations');

const FONT = '"Inter Variable","Inter",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';

const STYLE = `<style>
.dv-tile{fill:light-dark(#ffffff,#2a2a2e);stroke:light-dark(#e4e7ec,rgba(255,255,255,0.1))}
.dv-panel{fill:light-dark(#f7f8fa,#232327);stroke:light-dark(#e4e7ec,rgba(255,255,255,0.1))}
.dv-line{stroke:light-dark(#e6e9ee,#44464d)}
.dv-line-fill{fill:light-dark(#e6e9ee,#44464d)}
.dv-sub{stroke:light-dark(#c9ced6,#5c5f67)}
.dv-sub-fill{fill:light-dark(#c9ced6,#5c5f67)}
.dv-sub-box{fill:light-dark(#ffffff,#2a2a2e);stroke:light-dark(#c9ced6,#5c5f67)}
.dv-mark{fill:light-dark(#dce8fb,#263a5c);stroke:light-dark(#8fb0e8,#6f93d1)}
.dv-mark-fill{fill:light-dark(#dce8fb,#263a5c)}
.dv-ink{stroke:light-dark(#2f5ea8,#cfdffb)}
.dv-ink-fill{fill:light-dark(#2f5ea8,#cfdffb)}
.dv-ink-box{fill:light-dark(#ffffff,#2a2a2e);stroke:light-dark(#2f5ea8,#cfdffb)}
.dv-paper{fill:light-dark(#ffffff,#2a2a2e)}
.dv-h2{fill:light-dark(#6e56cf,#b4a5f5)}
.dv-h3{fill:light-dark(#d6409f,#f19cc9)}
.dv-h4{fill:light-dark(#1f9aa8,#7fd6df)}
.dv-good{fill:light-dark(#2f9e5a,#6fd39a)}
.dv-warn{fill:light-dark(#d68a1f,#f2c06b)}
.dv-bad{fill:light-dark(#d64545,#f08a8a)}
.dv-warm-a{stop-color:light-dark(#f6b26b,#b8743a)}
.dv-warm-b{stop-color:light-dark(#e06c8c,#a84a66)}
.dv-text{fill:light-dark(#3b4250,#c9ced6);font-family:${FONT};font-size:13px}
.dv-text-strong{fill:light-dark(#1f2430,#eef0f3);font-family:${FONT};font-size:14px;font-weight:600}
.dv-text-small{fill:light-dark(#5b6270,#a3a8b2);font-family:${FONT};font-size:11px;font-style:italic}
.dv-num{fill:light-dark(#2f5ea8,#cfdffb);font-family:${FONT};font-weight:700}
</style>`;

const R = 'stroke-linecap="round" stroke-linejoin="round" fill="none"';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ------------------------------------------------------------------ glyphs
 * Each glyph draws inside a 64x64 box (0..64). Keep strokes 2.5–3.5.
 */
const bars = (hs, cls = () => 'dv-ink-fill', x0 = 10, w = 8, gap = 2.5, base = 52) =>
  hs.map((h, i) => `<rect class="${cls(i)}" x="${x0 + i * (w + gap)}" y="${base - h}" width="${w}" height="${h}" rx="1.5"/>`).join('');

const G = {
  /* data information */
  'data-detailed': () => bars([16, 22, 28, 38, 26], () => 'dv-ink-fill') + `<path class="dv-sub" d="M8 54 H58" stroke-width="2" ${R}/>`,
  'data-aggregated': () => bars([20, 32, 26], () => 'dv-ink-fill', 10, 13, 3) + `<path class="dv-sub" d="M8 54 H58" stroke-width="2" ${R}/>`,
  'data-filtered': () =>
    bars([16, 22, 28, 38, 26], (i) => (i < 2 ? 'dv-line-fill' : 'dv-ink-fill')) +
    `<rect class="dv-ink" x="28" y="9" width="30" height="47" rx="4" stroke-width="2" stroke-dasharray="3 3" ${R}/>`,
  'data-threshold': () =>
    bars([16, 22, 28, 38, 26], () => 'dv-line-fill') +
    [24, 38, 26].map((h, j) => {
      const i = j + 2; const top = 52 - h; return `<rect class="dv-ink-fill" x="${10 + i * 10.5}" y="${top}" width="8" height="${30 - top}" rx="1.5"/>`;
    }).join('') +
    `<path class="dv-ink" d="M6 30 H60" stroke-width="2" stroke-dasharray="4 3" ${R}/>`,
  'data-derived': () =>
    `<path class="dv-mark-fill" d="M8 52 V40 C20 40 24 34 30 22 C36 10 42 12 48 24 L56 34 V52 Z"/>` +
    `<path class="dv-ink" d="M8 40 C20 40 24 34 30 22 C36 10 42 12 48 24 L56 34" stroke-width="3" ${R}/>` +
    `<circle class="dv-ink-box" cx="22" cy="36" r="6" stroke-width="3"/>`,
  'data-individual': () => bars([16, 22, 28, 38, 26], (i) => (i === 3 ? 'dv-ink-fill' : 'dv-line-fill')) + `<path class="dv-sub" d="M8 54 H58" stroke-width="2" ${R}/>`,

  /* meta information */
  'meta-source': () =>
    `<ellipse class="dv-mark" cx="26" cy="16" rx="14" ry="5" stroke-width="2.5"/>` +
    `<path class="dv-mark" d="M12 16 V44 C12 47 18 49 26 49 C34 49 40 47 40 44 V16" stroke-width="2.5"/>` +
    `<path class="dv-sub" d="M12 26 C12 29 18 31 26 31 C34 31 40 29 40 26 M12 36 C12 39 18 41 26 41 C34 41 40 39 40 36" stroke-width="2" ${R}/>` +
    `<path class="dv-ink" d="M44 40 H56 M51 35 L56 40 L51 45" stroke-width="3" ${R}/>`,
  'meta-disclaimer': () =>
    `<rect class="dv-sub-box" x="10" y="8" width="40" height="48" rx="5" stroke-width="2.5"/>` +
    `<path class="dv-line" d="M17 20 H43 M17 28 H39 M17 36 H43" stroke-width="3" ${R}/>` +
    `<circle class="dv-ink-fill" cx="48" cy="46" r="10"/>` +
    `<path d="M48 45 V51" stroke="#fff" stroke-width="3" ${R}/><circle cx="48" cy="40.5" r="1.8" fill="#fff"/>`,
  'meta-description': () =>
    `<rect class="dv-sub-box" x="8" y="10" width="48" height="44" rx="5" stroke-width="2.5"/>` +
    `<path class="dv-ink" d="M15 21 H40" stroke-width="4" ${R}/>` +
    `<path class="dv-line" d="M15 32 H49 M15 40 H45 M15 48 H34" stroke-width="3" ${R}/>`,
  'meta-update': () =>
    `<circle class="dv-mark" cx="32" cy="32" r="21" stroke-width="2.5"/>` +
    `<path class="dv-ink" d="M32 20 V32 L41 38" stroke-width="3.5" ${R}/>` +
    `<path class="dv-ink" d="M52 14 V22 H44" stroke-width="3" ${R}/>`,
  'meta-annotation': () =>
    `<path class="dv-sub" d="M8 54 H58" stroke-width="2" ${R}/>` +
    `<path class="dv-ink" d="M8 46 L20 40 L30 44 L42 26 L56 32" stroke-width="3" ${R}/>` +
    `<circle class="dv-ink-fill" cx="42" cy="26" r="3.5"/>` +
    `<path class="dv-ink" d="M42 20 V14" stroke-width="2" ${R}/>` +
    `<rect class="dv-mark" x="22" y="4" width="34" height="11" rx="4" stroke-width="2"/>` +
    `<path class="dv-ink" d="M27 9.5 H48" stroke-width="2" ${R}/>`,

  /* visual representations */
  'vis-numbers': () => `<text class="dv-num" x="32" y="44" font-size="30" text-anchor="middle">42</text>`,
  'vis-trend-arrows': () =>
    `<path class="dv-good" d="M20 10 L34 28 H6 Z"/>` +
    `<path class="dv-bad" d="M44 54 L30 36 H58 Z"/>`,
  'vis-pictograms': () =>
    [12, 32, 52].map((x, i) =>
      `<g class="${i < 2 ? 'dv-ink-fill' : 'dv-line-fill'}"><circle cx="${x}" cy="20" r="6"/><path d="M${x - 8} 50 V38 C${x - 8} 31 ${x - 5} 29 ${x} 29 C${x + 5} 29 ${x + 8} 31 ${x + 8} 38 V50 Z"/></g>`,
    ).join(''),
  'vis-gauges': () =>
    `<path class="dv-line" d="M10 38 A22 22 0 0 1 54 38" stroke-width="6" ${R}/>` +
    `<path class="dv-ink" d="M10 38 A22 22 0 0 1 44 20" stroke-width="6" ${R}/>` +
    `<path class="dv-ink" d="M32 38 L41 26" stroke-width="3" ${R}/><circle class="dv-ink-fill" cx="32" cy="38" r="3"/>` +
    `<rect class="dv-line-fill" x="10" y="48" width="44" height="6" rx="3"/><rect class="dv-ink-fill" x="10" y="48" width="30" height="6" rx="3"/>`,
  'vis-signature': () =>
    `<path class="dv-mark-fill" d="M6 48 L16 36 L24 40 L34 22 L44 30 L58 16 V50 H6 Z" opacity="0.8"/>` +
    `<path class="dv-ink" d="M6 48 L16 36 L24 40 L34 22 L44 30 L58 16" stroke-width="3" ${R}/>`,
  'vis-detailed': () =>
    `<path class="dv-sub" d="M12 8 V52 H58" stroke-width="2" ${R}/>` +
    `<path class="dv-sub" d="M8 16 H12 M8 28 H12 M8 40 H12 M24 52 V56 M36 52 V56 M48 52 V56" stroke-width="2" ${R}/>` +
    `<path class="dv-line" d="M12 16 H58 M12 28 H58 M12 40 H58" stroke-width="1.5" ${R}/>` +
    `<path class="dv-ink" d="M14 44 L24 34 L34 38 L44 20 L56 26" stroke-width="3" ${R}/>` +
    `<circle class="dv-ink-box" cx="44" cy="20" r="3" stroke-width="2"/>`,
  'vis-tables': () =>
    `<rect class="dv-sub-box" x="6" y="10" width="52" height="44" rx="4" stroke-width="2.5"/>` +
    `<rect class="dv-mark-fill" x="7.5" y="11.5" width="49" height="9"/>` +
    `<path class="dv-sub" d="M6 21 H58 M6 32 H58 M6 43 H58 M24 10 V54 M41 10 V54" stroke-width="2" ${R}/>`,
  'vis-lists': () =>
    [14, 26, 38, 50].map((y, i) =>
      `<circle class="dv-ink-fill" cx="10" cy="${y}" r="3"/><path class="dv-line" d="M18 ${y} H${[54, 46, 52, 40][i]}" stroke-width="4" ${R}/>`,
    ).join(''),
  'vis-maps': () =>
    `<path class="dv-mark" d="M8 18 L22 12 L32 18 L46 12 L56 16 L54 34 L58 46 L44 52 L30 46 L18 52 L8 44 L10 30 Z" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path class="dv-sub" d="M22 12 L24 30 L18 52 M32 18 L34 34 L30 46 M46 12 L44 34 L44 52" stroke-width="1.5" ${R}/>` +
    `<path class="dv-ink-fill" d="M38 40 C38 40 30 31 30 26 A8 8 0 0 1 46 26 C46 31 38 40 38 40 Z"/><circle class="dv-paper" cx="38" cy="26" r="3"/>`,

  /* interactions */
  'int-exploration': () =>
    `<path class="dv-sub" d="M6 50 H44" stroke-width="2" ${R}/>` +
    `<path class="dv-line" d="M6 42 L14 34 L22 38 L32 24 L42 30" stroke-width="3" ${R}/>` +
    `<circle class="dv-ink-box" cx="34" cy="28" r="12" stroke-width="3.5" fill-opacity="0.6"/>` +
    `<path class="dv-ink" d="M26 32 L32 24 L40 29" stroke-width="3" ${R}/>` +
    `<path class="dv-ink" d="M43 37 L56 50" stroke-width="5" ${R}/>`,
  'int-navigation': () =>
    `<rect class="dv-sub-box" x="6" y="18" width="52" height="38" rx="4" stroke-width="2.5"/>` +
    `<path class="dv-ink-box" d="M6 18 V12 A4 4 0 0 1 10 8 H22 A4 4 0 0 1 26 12 V18" stroke-width="2.5"/>` +
    `<path class="dv-sub" d="M28 18 V12 A4 4 0 0 1 32 8 H44 A4 4 0 0 1 48 12 V18" stroke-width="2.5" ${R}/>` +
    `<path class="dv-ink" d="M22 37 H42 M36 31 L42 37 L36 43" stroke-width="3.5" ${R}/>`,
  'int-personalization': () =>
    `<rect class="dv-sub-box" x="6" y="8" width="22" height="22" rx="4" stroke-width="2.5"/>` +
    `<rect class="dv-sub-box" x="6" y="34" width="22" height="22" rx="4" stroke-width="2.5"/>` +
    `<rect class="dv-mark" x="34" y="8" width="24" height="48" rx="4" stroke-width="2.5" stroke-dasharray="4 3"/>` +
    `<path class="dv-ink" d="M46 20 V44 M40 26 L46 20 L52 26 M40 38 L46 44 L52 38" stroke-width="3" ${R}/>`,
  'int-filter': () =>
    `<path class="dv-mark" d="M8 10 H56 L38 32 V50 L26 56 V32 Z" stroke-width="3" stroke-linejoin="round"/>` +
    `<path class="dv-ink" d="M14 14 H50" stroke-width="3" ${R}/>`,

  /* screenspace */
  'space-screenfit': () =>
    `<rect class="dv-sub-box" x="6" y="6" width="52" height="52" rx="6" stroke-width="3"/>` +
    `<path class="dv-ink" d="M32 14 V50 M14 32 H50 M27 19 L32 14 L37 19 M27 45 L32 50 L37 45 M19 27 L14 32 L19 37 M45 27 L50 32 L45 37" stroke-width="3" ${R}/>`,
  'space-overflow': () =>
    `<path class="dv-sub" d="M8 58 V12 A6 6 0 0 1 14 6 H50 A6 6 0 0 1 56 12 V58" stroke-width="3" ${R}/>` +
    `<path class="dv-sub" d="M8 58 H56" stroke-width="3" stroke-dasharray="3 4" ${R}/>` +
    `<path class="dv-line" d="M16 18 H48 M16 28 H42 M16 38 H48 M16 48 H38" stroke-width="4" ${R}/>` +
    `<path class="dv-ink" d="M32 40 V60 M26 54 L32 60 L38 54" stroke-width="3" ${R}/>`,
  'space-detail': () =>
    bars([14, 20, 30, 18], (i) => (i === 2 ? 'dv-ink-fill' : 'dv-line-fill'), 10, 9, 3, 56) +
    `<path class="dv-ink-fill" d="M20 4 H52 A4 4 0 0 1 56 8 V20 A4 4 0 0 1 52 24 H42 L37 29 L33 24 H20 A4 4 0 0 1 16 20 V8 A4 4 0 0 1 20 4 Z"/>` +
    `<path d="M22 11 H48 M22 17 H38" stroke="#fff" stroke-width="2.5" ${R}/>`,
  'space-parameterized': () =>
    `<rect class="dv-sub-box" x="8" y="8" width="48" height="16" rx="8" stroke-width="2.5"/>` +
    `<path class="dv-ink" d="M44 14 L47 18 L50 14" stroke-width="2.5" ${R}/><path class="dv-line" d="M15 16 H34" stroke-width="3" ${R}/>` +
    `<circle class="dv-ink-box" cx="16" cy="44" r="8" stroke-width="2.5"/><circle class="dv-ink-fill" cx="16" cy="44" r="4"/>` +
    `<rect class="dv-ink-fill" x="30" y="36" width="28" height="16" rx="8"/><circle class="dv-paper" cx="50" cy="44" r="5.5"/>`,
  'space-pages': () =>
    `<rect class="dv-sub-box" x="22" y="6" width="34" height="38" rx="5" stroke-width="2.5"/>` +
    `<rect class="dv-sub-box" x="15" y="13" width="34" height="38" rx="5" stroke-width="2.5"/>` +
    `<rect class="dv-ink-box" x="8" y="20" width="34" height="38" rx="5" stroke-width="3"/>` +
    `<path class="dv-line" d="M15 32 H35 M15 40 H30 M15 48 H35" stroke-width="3" ${R}/>`,

  /* structure */
  'struct-single': () =>
    `<rect class="dv-ink-box" x="14" y="8" width="36" height="48" rx="5" stroke-width="3"/>` +
    `<path class="dv-line" d="M21 20 H43 M21 30 H39 M21 40 H43" stroke-width="3" ${R}/>`,
  'struct-hierarchical': () =>
    `<path class="dv-sub" d="M32 20 V28 M14 28 H50 M14 28 V36 M32 28 V36 M50 28 V36" stroke-width="2" ${R}/>` +
    `<rect class="dv-ink-box" x="24" y="6" width="16" height="14" rx="3" stroke-width="2.5"/>` +
    [6, 24, 42].map((x) => `<rect class="dv-sub-box" x="${x}" y="36" width="16" height="14" rx="3" stroke-width="2.5"/>`).join('') +
    `<path class="dv-sub" d="M14 50 V54 M10 54 H18" stroke-width="2" ${R}/>`,
  'struct-parallel': () =>
    `<path class="dv-ink" d="M18 32 H46" stroke-width="2.5" ${R}/>` +
    [4, 24, 44].map((x, i) => `<rect class="${i === 0 ? 'dv-ink-box' : 'dv-sub-box'}" x="${x}" y="20" width="16" height="24" rx="3" stroke-width="2.5"/>`).join(''),
  'struct-open': () =>
    `<path class="dv-sub" d="M18 18 L44 14 M18 18 L26 46 M44 14 L48 42 M26 46 L48 42" stroke-width="2" stroke-dasharray="3 3" ${R}/>` +
    `<rect class="dv-ink-box" x="8" y="8" width="18" height="16" rx="3" stroke-width="2.5"/>` +
    `<rect class="dv-sub-box" x="36" y="4" width="18" height="16" rx="3" stroke-width="2.5"/>` +
    `<rect class="dv-sub-box" x="16" y="40" width="18" height="16" rx="3" stroke-width="2.5"/>` +
    `<rect class="dv-sub-box" x="40" y="34" width="18" height="16" rx="3" stroke-width="2.5"/>`,
  'struct-semantic': () =>
    `<circle class="dv-mark" cx="32" cy="32" r="8" stroke-width="2.5"/>` +
    `<path class="dv-sub" d="M26 26 L18 18 M38 26 L46 18 M26 38 L18 46 M38 38 L46 46" stroke-width="2" ${R}/>` +
    [[4, 4], [42, 4], [4, 42], [42, 42]].map(([x, y]) => `<rect class="dv-sub-box" x="${x}" y="${y}" width="18" height="18" rx="3" stroke-width="2.5"/>`).join('') +
    `<circle class="dv-ink-fill" cx="13" cy="13" r="3.5"/><path class="dv-ink-fill" d="M51 9 L55 16 H47 Z"/><rect class="dv-ink-fill" x="9.5" y="47.5" width="7" height="7" rx="1"/><path class="dv-ink" d="M47 51 H55 M51 47 V55" stroke-width="2.5" ${R}/>`,

  /* page layout */
  'layout-open': () =>
    `<rect class="dv-mark" x="6" y="6" width="30" height="22" rx="3" stroke-width="2"/>` +
    `<rect class="dv-sub-box" x="40" y="6" width="18" height="30" rx="3" stroke-width="2"/>` +
    `<rect class="dv-sub-box" x="6" y="32" width="14" height="26" rx="3" stroke-width="2"/>` +
    `<rect class="dv-sub-box" x="24" y="32" width="12" height="12" rx="3" stroke-width="2"/>` +
    `<rect class="dv-mark" x="24" y="48" width="34" height="10" rx="3" stroke-width="2"/>` +
    `<rect class="dv-sub-box" x="40" y="40" width="18" height="4" rx="1" stroke-width="1.5"/>`,
  'layout-table': () =>
    [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) =>
      `<rect class="${c === 0 ? 'dv-mark' : 'dv-sub-box'}" x="${6 + c * 18}" y="${6 + r * 18}" width="15" height="15" rx="2.5" stroke-width="2"/>`)).join('') +
    [0, 1, 2].map((r) => `<path class="dv-ink" d="M${28} ${17 + r * 18} l3 -5 l3 2 l3 -4" stroke-width="1.8" ${R}/><path class="dv-ink" d="M${46} ${17 + r * 18} l3 -5 l3 2 l3 -4" stroke-width="1.8" ${R}/>`).join(''),
  'layout-stratified': () =>
    [6, 16, 26].map((x) => `<rect class="dv-mark" x="${x === 6 ? 6 : x === 16 ? 24 : 42}" y="6" width="16" height="12" rx="3" stroke-width="2"/>`).join('') +
    `<rect class="dv-sub-box" x="6" y="22" width="25" height="16" rx="3" stroke-width="2"/><rect class="dv-sub-box" x="33" y="22" width="25" height="16" rx="3" stroke-width="2"/>` +
    `<rect class="dv-sub-box" x="6" y="42" width="52" height="16" rx="3" stroke-width="2"/>` +
    `<path class="dv-line" d="M12 48 H50 M12 53 H42" stroke-width="2" ${R}/>`,
  'layout-grouped': () =>
    `<rect class="dv-mark-fill" x="4" y="4" width="27" height="56" rx="5"/>` +
    `<rect class="dv-line-fill" x="34" y="4" width="26" height="56" rx="5"/>` +
    [[8, 8], [8, 24], [8, 40], [38, 8], [38, 24], [38, 40]].map(([x, y]) => `<rect class="dv-sub-box" x="${x}" y="${y}" width="${x < 30 ? 19 : 18}" height="13" rx="2.5" stroke-width="2"/>`).join(''),
  'layout-schematic': () =>
    `<path class="dv-sub" d="M6 10 H40 V26 H58 V56 H6 Z" stroke-width="2.5" stroke-linejoin="round" fill="none"/>` +
    `<path class="dv-line" d="M24 10 V34 H6 M40 26 V40 H58" stroke-width="2" ${R}/>` +
    [[9, 14], [27, 14], [9, 38], [30, 42], [44, 30], [44, 44]].map(([x, y], i) => `<rect class="${i % 2 ? 'dv-mark' : 'dv-ink-fill'}" x="${x}" y="${y}" width="${i % 2 ? 11 : 8}" height="${i % 2 ? 8 : 8}" rx="2" stroke-width="1.5"/>`).join(''),

  /* color */
  'color-distinct': () =>
    [['dv-ink-fill', 6, 6], ['dv-h2', 34, 6], ['dv-h3', 6, 34], ['dv-h4', 34, 34]].map(([c, x, y]) =>
      `<rect class="dv-sub-box" x="${x}" y="${y}" width="24" height="24" rx="4" stroke-width="2"/>` +
      `<rect class="${c}" x="${x + 5}" y="${y + 12}" width="4" height="8" rx="1"/><rect class="${c}" x="${x + 10.5}" y="${y + 7}" width="4" height="13" rx="1"/><rect class="${c}" x="${x + 16}" y="${y + 10}" width="4" height="10" rx="1"/>`,
    ).join(''),
  'color-shared': () =>
    [[6, 6], [34, 6], [6, 34], [34, 34]].map(([x, y], i) =>
      `<rect class="dv-sub-box" x="${x}" y="${y}" width="24" height="24" rx="4" stroke-width="2"/>` +
      `<rect class="dv-ink-fill" x="${x + 5}" y="${y + 12}" width="4" height="8" rx="1"/><rect class="${i % 2 ? 'dv-mark-fill' : 'dv-ink-fill'}" x="${x + 10.5}" y="${y + 7}" width="4" height="13" rx="1"/><rect class="dv-ink-fill" x="${x + 16}" y="${y + 10}" width="4" height="10" rx="1"/>`,
    ).join(''),
  'color-encoding': () =>
    bars([18, 30, 24, 40, 14], (i) => ['dv-ink-fill', 'dv-h2', 'dv-h3', 'dv-h4', 'dv-warn'][i]) +
    `<path class="dv-sub" d="M8 54 H58" stroke-width="2" ${R}/>`,
  'color-semantic': () =>
    `<rect class="dv-sub-box" x="20" y="4" width="24" height="56" rx="8" stroke-width="2.5"/>` +
    `<circle class="dv-bad" cx="32" cy="16" r="6.5"/><circle class="dv-warn" cx="32" cy="32" r="6.5"/><circle class="dv-good" cx="32" cy="48" r="6.5"/>`,
  'color-emotive': (id) =>
    `<defs><linearGradient id="${id}-warm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="dv-warm-a"/><stop offset="1" class="dv-warm-b"/></linearGradient></defs>` +
    `<rect x="6" y="6" width="52" height="52" rx="10" fill="url(#${id}-warm)"/>` +
    `<path d="M32 46 C20 38 16 32 16 26 A8 8 0 0 1 32 22 A8 8 0 0 1 48 26 C48 32 44 38 32 46 Z" fill="#fff" opacity="0.92"/>`,
};

/* ------------------------------------------------------------ pattern groups */
const GROUPS = {
  'data-information': {
    title: 'Data information',
    items: [['data-detailed', 'Detailed dataset'], ['data-aggregated', 'Aggregated'], ['data-filtered', 'Filtered'], ['data-threshold', 'Thresholds'], ['data-derived', 'Derived values'], ['data-individual', 'Individual values']],
    axis: ['More data', 'Less data'],
  },
  'meta-information': {
    title: 'Meta information',
    items: [['meta-source', 'Data source'], ['meta-disclaimer', 'Disclaimer'], ['meta-description', 'Description'], ['meta-update', 'Update info'], ['meta-annotation', 'Annotations']],
  },
  'visual-representations': {
    title: 'Visual representations',
    items: [['vis-tables', 'Tables'], ['vis-lists', 'Text lists'], ['vis-maps', 'Maps'], ['vis-detailed', 'Detailed charts'], ['vis-signature', 'Signature charts'], ['vis-gauges', 'Gauges, progress'], ['vis-trend-arrows', 'Trend arrows'], ['vis-pictograms', 'Pictograms'], ['vis-numbers', 'Numbers']],
    axis: ['More detail', 'Less detail'],
    perRow: 5,
  },
  interactions: {
    title: 'Interactions',
    items: [['int-exploration', 'Exploration'], ['int-navigation', 'Navigation'], ['int-personalization', 'Personalization'], ['int-filter', 'Filter and focus']],
  },
  screenspace: {
    title: 'Screenspace',
    items: [['space-screenfit', 'Screenfit'], ['space-overflow', 'Overflow'], ['space-detail', 'Detail on demand'], ['space-parameterized', 'Parameterized'], ['space-pages', 'Multiple pages']],
    axis: ['More concise', 'Less concise'],
  },
  structure: {
    title: 'Structure',
    items: [['struct-single', 'Single page'], ['struct-hierarchical', 'Hierarchical'], ['struct-parallel', 'Parallel'], ['struct-open', 'Open'], ['struct-semantic', 'Semantic']],
  },
  'page-layout': {
    title: 'Page layout',
    items: [['layout-open', 'Open'], ['layout-table', 'Table'], ['layout-stratified', 'Stratified'], ['layout-grouped', 'Grouped'], ['layout-schematic', 'Schematic']],
  },
  color: {
    title: 'Color',
    items: [['color-distinct', 'Distinct'], ['color-shared', 'Shared'], ['color-encoding', 'Data encoding'], ['color-semantic', 'Semantic'], ['color-emotive', 'Emotive']],
  },
};

/* ------------------------------------------------------------------ helpers */
const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">\n  <title>${esc(title)}</title>\n  <defs>${STYLE}</defs>\n  ${body}\n</svg>\n`;

const place = (key, x, y, size = 64, id = key) => {
  const s = size / 64;
  return `<g transform="translate(${x} ${y}) scale(${s})">${G[key](`${id}-${Math.round(x)}-${Math.round(y)}`)}</g>`;
};

const arrowRow = (x1, x2, y, [left, right]) =>
  `<text class="dv-text-strong" x="${x1}" y="${y + 5}">${esc(left)}</text>` +
  `<text class="dv-text-strong" x="${x2}" y="${y + 5}" text-anchor="end">${esc(right)}</text>` +
  `<path class="dv-sub" d="M${x1 + left.length * 8 + 12} ${y} H${x2 - right.length * 8 - 12}" stroke-width="2" ${R}/>` +
  `<path class="dv-sub" d="M${x1 + left.length * 8 + 19} ${y - 5} l-7 5 l7 5 M${x2 - right.length * 8 - 19} ${y - 5} l7 5 l-7 5" stroke-width="2" ${R}/>`;

/** A row (or rows) of tiles with a glyph and label in each, plus an optional axis. */
const groupFigure = (key, { items, axis, perRow = 6 }) => {
  const cell = 104;
  const rows = Math.ceil(items.length / perRow);
  const rowH = 128;
  // Every group figure is six cells wide, so their glyphs render at one size
  const w = 6 * cell + 16;
  const h = rows * rowH + (axis ? 40 : 0) + 8;
  let body = '';
  items.forEach(([glyph, label], i) => {
    const c = i % perRow;
    const r = Math.floor(i / perRow);
    const inRow = Math.min(perRow, items.length - r * perRow);
    const offset = ((6 - inRow) * cell) / 2;
    const x = 8 + offset + c * cell;
    const y = 8 + r * rowH;
    body += `<rect class="dv-tile" x="${x + 6}" y="${y}" width="${cell - 12}" height="${cell - 12}" rx="14" stroke-width="1.5"/>`;
    body += place(glyph, x + 18, y + 14, 64, `${key}-${glyph}`);
    body += `<text class="dv-text" x="${x + cell / 2}" y="${y + cell + 12}" text-anchor="middle">${esc(label)}</text>`;
  });
  if (axis) body += arrowRow(14, w - 14, rows * rowH + 22, axis);
  return { w, h, body };
};

const files = [];
const out = (rel, content) => files.push([join(outDir, rel), content]);

/* ---------------------------------------------------------- pattern icons */
for (const [group, { items }] of Object.entries(GROUPS)) {
  for (const [glyph, label] of items) {
    out(`patterns/${glyph}.svg`, svg(64, 64, `<rect class="dv-tile" x="1" y="1" width="62" height="62" rx="14" stroke-width="1.5"/>${place(glyph, 10, 10, 44, `icon-${glyph}`)}`, label));
  }
  const fig = groupFigure(group, GROUPS[group]);
  out(`figures/patterns-${group}.svg`, svg(fig.w, fig.h, fig.body, `${GROUPS[group].title} patterns`));
}

/* ------------------------------------------------------------- cheatsheets
 * Eight numbered cards in the order of the design process, as in the original
 * cheatsheets: compact (two columns) and vertical (one column).
 */
{
  const ORDER = ['data-information', 'structure', 'visual-representations', 'page-layout', 'screenspace', 'interactions', 'meta-information', 'color'];
  const NOTES = {
    'int-exploration': 'Detail on demand, tooltips, brushing and linking',
    'int-navigation': 'Links, tabs, buttons, scrolling, pan and zoom',
    'int-personalization': 'Resize, add or remove widgets, set parameters',
    'int-filter': 'Filter parameters, search, full screen',
  };
  const CARD_W = 600;
  const hasNotesFor = (items) => items.some(([g]) => NOTES[g]);
  const wrap = (text, max) => {
    const lines = []; let line = '';
    for (const word of text.split(' ')) {
      if (line && (line + ' ' + word).length > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
    }
    return [...lines, line];
  };

  /** One numbered card; returns its markup and height. */
  const card = (n, key, x0, y0) => {
    const { title, items, axis } = GROUPS[key];
    const perRow = items.length > 6 ? 5 : items.length;
    const rows = Math.ceil(items.length / perRow);
    const cell = Math.min(hasNotesFor(items) ? 140 : 104, (CARD_W - 32) / perRow);
    const hasNotes = items.some(([g]) => NOTES[g]);
    const rowH = 118 + (hasNotes ? 50 : 0);
    const h = 52 + rows * rowH + (axis ? 34 : 0) + 8;
    let b = `<rect class="dv-panel" x="${x0}" y="${y0}" width="${CARD_W}" height="${h}" rx="16" stroke-width="1.5"/>`;
    b += `<circle class="dv-ink-fill" cx="${x0 + 30}" cy="${y0 + 28}" r="13"/>`;
    b += `<text x="${x0 + 30}" y="${y0 + 33}" text-anchor="middle" class="dv-text-strong" style="fill:light-dark(#ffffff,#1f2430)">${n}</text>`;
    b += `<text class="dv-text-strong" x="${x0 + 52}" y="${y0 + 33}" style="font-size:17px">${esc(title)}</text>`;
    items.forEach(([glyph, label], i) => {
      const r = Math.floor(i / perRow); const c = i % perRow;
      const inRow = Math.min(perRow, items.length - r * perRow);
      const left = x0 + (CARD_W - inRow * cell) / 2;
      const cx = left + c * cell + cell / 2;
      const y = y0 + 52 + r * rowH;
      b += `<rect class="dv-tile" x="${cx - 40}" y="${y}" width="80" height="80" rx="14" stroke-width="1.5"/>`;
      b += place(glyph, cx - 28, y + 8, 56, `sheet-${n}-${glyph}`);
      const labelLines = wrap(label, Math.floor(cell / 7.5));
      labelLines.forEach((ln, k) => {
        b += `<text class="dv-text" x="${cx}" y="${y + 98 + k * 15}" text-anchor="middle">${esc(ln)}</text>`;
      });
      if (NOTES[glyph]) wrap(NOTES[glyph], Math.floor(cell / 6)).forEach((ln, k) => {
        b += `<text class="dv-text-small" x="${cx}" y="${y + 104 + labelLines.length * 15 + k * 13}" text-anchor="middle">${esc(ln)}</text>`;
      });
    });
    if (axis) b += arrowRow(x0 + 24, x0 + CARD_W - 24, y0 + 52 + rows * rowH + 14, axis);
    return { b, h };
  };

  const header = (W) =>
    `<text class="dv-text-strong" x="24" y="44" style="font-size:26px">Dashboard design cheatsheet</text>` +
    `<text class="dv-text-small" x="${W - 24}" y="44" text-anchor="end" style="font-size:12px">Adapted from Bach et al., Dashboard Design Patterns (IEEE VIS 2022)</text>`;

  // Compact: 1–4 on the left, 5–8 on the right
  {
    const W = CARD_W * 2 + 24 * 3;
    let body = header(W);
    const ys = [72, 72];
    ORDER.forEach((key, i) => {
      const col = i < 4 ? 0 : 1;
      const { b, h } = card(i + 1, key, 24 + col * (CARD_W + 24), ys[col]);
      body += b; ys[col] += h + 20;
    });
    out('figures/cheatsheet-compact.svg', svg(W, Math.max(...ys) + 4, body, 'Dashboard design cheatsheet, compact: the eight pattern groups in two columns'));
  }
  // Vertical: one column
  {
    const W = CARD_W + 48;
    let body =
      `<text class="dv-text-strong" x="24" y="44" style="font-size:26px">Dashboard design cheatsheet</text>` +
      `<text class="dv-text-small" x="24" y="66" style="font-size:12px">Adapted from Bach et al., Dashboard Design Patterns (IEEE VIS 2022)</text>`;
    let y = 88;
    ORDER.forEach((key, i) => {
      const { b, h } = card(i + 1, key, 24, y);
      body += b; y += h + 20;
    });
    out('figures/cheatsheet-vertical.svg', svg(W, y + 4, body, 'Dashboard design cheatsheet, vertical: the eight pattern groups in one column'));
  }
}

/* ------------------------------------------------------------ type wireframes
 * 320x200 browser frames with a wireframe of each dashboard type.
 */
const frame = (inner) =>
  `<rect class="dv-tile" x="4" y="4" width="312" height="192" rx="14" stroke-width="1.5"/>` +
  `<path class="dv-line" d="M4 26 H316" stroke-width="1.5"/>` +
  `<circle class="dv-line-fill" cx="20" cy="15" r="3.5"/><circle class="dv-line-fill" cx="32" cy="15" r="3.5"/><circle class="dv-line-fill" cx="44" cy="15" r="3.5"/>` +
  inner;
const box = (x, y, w, h, cls = 'dv-sub-box') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" stroke-width="1.5"/>`;
const txt = (x, y, w, sw = 4) => `<path class="dv-line" d="M${x} ${y} H${x + w}" stroke-width="${sw}" ${R}/>`;
const spark = (x, y, w, h) => `<path class="dv-ink" d="M${x} ${y + h} L${x + w * 0.2} ${y + h * 0.55} L${x + w * 0.4} ${y + h * 0.7} L${x + w * 0.65} ${y + h * 0.15} L${x + w} ${y + h * 0.35}" stroke-width="2.5" ${R}/>`;
const num = (x, y, s, t = '42') => `<text class="dv-num" x="${x}" y="${y}" font-size="${s}">${t}</text>`;
const miniBars = (x, y, hs, w = 7, cls = 'dv-ink-fill') => hs.map((h, i) => `<rect class="${cls}" x="${x + i * (w + 3)}" y="${y - h}" width="${w}" height="${h}" rx="1.5"/>`).join('');
const arrowUp = (x, y) => `<path class="dv-good" d="M${x} ${y} l6 -8 l6 8 Z"/>`;
const arrowDown = (x, y) => `<path class="dv-bad" d="M${x} ${y - 8} l6 8 l6 -8 Z"/>`;

const TYPES = {
  static: {
    title: 'Static dashboard: key numbers, trend arrows and signature charts on one screen',
    body: frame(
      [14, 116, 218].map((x, i) =>
        box(x, 36, 90, 62) + txt(x + 10, 48, 40, 3) + num(x + 10, 78, 22, ['42', '7.3', '96%'][i]) + (i === 1 ? arrowDown(x + 70, 76) : arrowUp(x + 70, 76)) + spark(x + 10, 84, 70, 8),
      ).join('') +
      box(14, 108, 143, 78) + txt(24, 120, 50, 3) + spark(24, 132, 120, 44) +
      box(165, 108, 141, 78) + txt(175, 120, 50, 3) + miniBars(178, 176, [20, 30, 26, 44, 34, 38, 24, 40, 30, 46, 36], 7),
    ),
  },
  magazine: {
    title: 'Magazine dashboard: a long page that interleaves narrative text, charts and tables',
    body: frame(
      `<path class="dv-ink" d="M30 44 H170" stroke-width="7" ${R}/>` + txt(30, 60, 220) + txt(30, 70, 200) +
      box(30, 82, 168, 60) + spark(42, 92, 144, 40) +
      txt(210, 88, 80, 3) + txt(210, 98, 70, 3) + txt(210, 108, 76, 3) + txt(210, 118, 60, 3) + txt(210, 128, 72, 3) +
      txt(30, 156, 230) + txt(30, 166, 210) +
      box(30, 176, 260, 30) + `<path class="dv-line" d="M30 186 H290 M120 176 V196 M210 176 V196" stroke-width="1.5"/>` +
      `<rect class="dv-paper" x="5" y="186" width="310" height="9" opacity="0.7"/>` +
      `<path class="dv-ink" d="M300 150 V182 M295 176 L300 182 L305 176" stroke-width="2.5" ${R}/>`,
    ),
  },
  infographic: {
    title: 'Infographic dashboard: pictograms, big numbers and annotations with decoration',
    body: frame(
      `<rect class="dv-mark-fill" x="5" y="27" width="310" height="44"/>` +
      `<path class="dv-ink" d="M24 46 H150" stroke-width="7" ${R}/>` + txt(24, 60, 100, 3) +
      `<circle class="dv-mark" cx="270" cy="49" r="16" stroke-width="2"/><path class="dv-ink" d="M262 52 l6 -8 l6 5 l6 -10" stroke-width="2.5" ${R}/>` +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<g class="${i < 7 ? 'dv-ink-fill' : 'dv-line-fill'}"><circle cx="${30 + i * 15}" cy="${92}" r="4.5"/><path d="M${24 + i * 15} 114 V105 C${24 + i * 15} 100 ${26 + i * 15} 99 ${30 + i * 15} 99 C${34 + i * 15} 99 ${36 + i * 15} 100 ${36 + i * 15} 105 V114 Z"/></g>`).join('') +
      num(30, 148, 26, '7 in 10') + txt(30, 162, 120, 3) +
      `<path class="dv-sub" d="M200 104 C210 90 236 86 254 96" stroke-width="1.5" stroke-dasharray="3 3" ${R}/>` +
      box(196, 104, 104, 82) + `<path class="dv-mark-fill" d="M206 176 L216 150 L232 160 L250 124 L268 140 L290 116 V176 Z"/>` + spark(206, 116, 84, 60) +
      `<rect class="dv-mark" x="246" y="80" width="56" height="18" rx="6" stroke-width="1.5"/><path class="dv-ink" d="M254 89 H292" stroke-width="2" ${R}/>`,
    ),
  },
  mini: {
    title: 'Embedded mini dashboard: a small panel of key values inside another interface',
    body: frame(
      `<rect class="dv-line-fill" x="5" y="27" width="56" height="168" opacity="0.6"/>` +
      [44, 60, 76, 92].map((y) => txt(16, y, 34, 4)).join('') +
      `<path class="dv-line" d="M76 44 H200" stroke-width="7" ${R}/>` +
      [64, 78, 92, 106, 120, 134, 148, 162, 176].map((y, i) => txt(76, y, [140, 120, 132, 100, 136, 110, 126, 90, 118][i], 4)).join('') +
      box(226, 38, 80, 148, 'dv-mark') +
      txt(236, 52, 40, 3) + num(236, 82, 22) + arrowUp(282, 80) + spark(236, 92, 60, 18) +
      `<path class="dv-sub" d="M236 122 H296" stroke-width="1.5" ${R}/>` +
      `<path class="dv-line" d="M236 146 H296" stroke-width="5" ${R}/><path class="dv-ink" d="M236 146 H274" stroke-width="5" ${R}/>` +
      miniBars(238, 176, [10, 16, 12, 20, 14], 7),
    ),
  },
  analytic: {
    title: 'Analytic dashboard: filters, tabs and linked, interactive charts that fit on screen',
    body: frame(
      [[14, 'dv-ink-box'], [64, 'dv-sub-box'], [114, 'dv-sub-box']].map(([x, c]) => `<rect class="${c}" x="${x}" y="34" width="44" height="14" rx="7" stroke-width="1.5"/>`).join('') +
      `<path class="dv-ink" d="M24 41 H48" stroke-width="2.5" ${R}/>` +
      `<rect class="dv-sub-box" x="226" y="34" width="80" height="14" rx="7" stroke-width="1.5"/><path class="dv-ink" d="M292 39 l3 4 l3 -4" stroke-width="2" ${R}/>` +
      box(14, 56, 70, 130) + [70, 86, 102, 118, 134, 150, 166].map((y, i) => `<rect class="${i === 2 ? 'dv-ink-fill' : 'dv-line-fill'}" x="22" y="${y}" width="${[48, 40, 54, 30, 44, 36, 24][i]}" height="8" rx="2"/>`).join('') +
      box(92, 56, 214, 70) +
      `<rect class="dv-mark-fill" x="170" y="62" width="50" height="58"/>` +
      `<path class="dv-sub" d="M102 116 H296" stroke-width="1.5" ${R}/>` +
      `<path class="dv-ink" d="M104 106 L130 96 L152 102 L176 80 L200 88 L224 72 L250 84 L272 70 L294 76" stroke-width="2.5" ${R}/>` +
      box(92, 134, 104, 52) + miniBars(102, 178, [14, 26, 20, 34, 24, 30, 18, 28], 9, 'dv-ink-fill') +
      box(204, 134, 102, 52) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle class="${i === 3 ? 'dv-ink-fill' : 'dv-mark-fill'}" cx="${216 + i * 11}" cy="${176 - ((i * 37) % 30)}" r="4"/>`).join('') +
      `<rect class="dv-ink-fill" x="236" y="140" width="56" height="18" rx="4"/><path d="M242 149 H282" stroke="#fff" stroke-width="2" ${R}/>`,
    ),
  },
  repository: {
    title: 'Repository dashboard: a searchable collection of many charts on one page',
    body: frame(
      `<rect class="dv-sub-box" x="14" y="34" width="180" height="16" rx="8" stroke-width="1.5"/><circle class="dv-ink" cx="27" cy="42" r="4" stroke-width="2" fill="none"/><path class="dv-ink" d="M30 45 l3 3" stroke-width="2" ${R}/>` + txt(40, 42, 60, 3) +
      [0, 1, 2, 3].flatMap((c) => [0, 1, 2].map((r) => {
        const x = 14 + c * 74; const y = 58 + r * 46;
        const k = (c + r * 4) % 3;
        return box(x, y, 68, 40) + txt(x + 8, y + 9, 26, 2.5) + (k === 0 ? spark(x + 8, y + 16, 52, 18) : k === 1 ? miniBars(x + 10, y + 35, [8, 14, 10, 18, 12], 6) : `<circle class="dv-mark" cx="${x + 34}" cy="${y + 26}" r="9" stroke-width="2"/><path class="dv-ink" d="M${x + 34} ${y + 17} A9 9 0 0 1 ${x + 42} ${y + 30}" stroke-width="3" ${R}/>`);
      })).join('') +
      `<rect class="dv-paper" x="5" y="186" width="310" height="9" opacity="0.7"/>`,
    ),
  },
};
for (const [key, { title, body }] of Object.entries(TYPES)) out(`types/${key}.svg`, svg(320, 200, body, title));

/* -------------------------------------------------------------- tradeoffs */
{
  // Four parameters on the corners of a square, every pair linked both ways.
  const W = 560; const H = 370;
  const nodes = {
    screenspace: { x: 30, y: 24, label: 'Screenspace', glyph: 'space-screenfit' },
    pages: { x: 390, y: 24, label: 'Number of pages', glyph: 'space-pages' },
    abstraction: { x: 30, y: 210, label: 'Abstraction', glyph: 'data-aggregated' },
    interaction: { x: 390, y: 210, label: 'Interaction', glyph: 'int-exploration' },
  };
  let body = '';
  const centre = (n) => [n.x + 70, n.y + 48];
  const link = (a, b, inset = 82) => {
    const [x1, y1] = centre(nodes[a]); const [x2, y2] = centre(nodes[b]);
    const dx = x2 - x1; const dy = y2 - y1; const len = Math.hypot(dx, dy);
    const ux = dx / len; const uy = dy / len;
    const k1 = Math.abs(ux) > 0.9 ? 82 : Math.abs(uy) > 0.9 ? 56 : 96;
    const sx = x1 + ux * k1; const sy = y1 + uy * k1; const ex = x2 - ux * k1; const ey = y2 - uy * k1;
    const head = (px, py, dirx, diry) => `<path class="dv-ink" d="M${px - dirx * 9 - diry * 6} ${py - diry * 9 + dirx * 6} L${px} ${py} L${px - dirx * 9 + diry * 6} ${py - diry * 9 - dirx * 6}" stroke-width="2.5" ${R}/>`;
    return `<path class="dv-ink" d="M${sx} ${sy} L${ex} ${ey}" stroke-width="2.5" ${R}/>` + head(ex, ey, ux, uy) + head(sx, sy, -ux, -uy);
  };
  for (const [a, b] of [['screenspace', 'pages'], ['abstraction', 'interaction'], ['screenspace', 'abstraction'], ['pages', 'interaction'], ['screenspace', 'interaction'], ['pages', 'abstraction']]) body += link(a, b);
  for (const n of Object.values(nodes)) {
    body += `<rect class="dv-tile" x="${n.x}" y="${n.y}" width="140" height="96" rx="14" stroke-width="1.5"/>`;
    body += place(n.glyph, n.x + 44, n.y + 8, 52, `tradeoff-${n.glyph}`);
    body += `<text class="dv-text-strong" x="${n.x + 70}" y="${n.y + 78}" text-anchor="middle">${n.label}</text>`;
  }
  body += `<rect class="dv-mark" x="70" y="326" width="420" height="32" rx="10" stroke-width="1.5"/>`;
  body += `<text class="dv-text" x="280" y="347" text-anchor="middle">Decrease one parameter, and one or more others increase</text>`;
  out('figures/tradeoffs-parameters.svg', svg(W, H, body, 'The four dashboard design parameters: screenspace, number of pages, abstraction and interaction. Decreasing one requires increasing one or more of the others.'));

  // Balancing: decreasing screenspace pushes the other three up.
  const sliders = [['Screenspace', 0.25, 'down'], ['Pages', 0.7, 'up'], ['Abstraction', 0.62, 'up'], ['Interaction', 0.75, 'up']];
  let b2 = '';
  sliders.forEach(([label, v, dir], i) => {
    const x = 50 + i * 120; const top = 24; const h = 150;
    b2 += `<rect class="dv-line-fill" x="${x - 5}" y="${top}" width="10" height="${h}" rx="5"/>`;
    b2 += `<rect class="${dir === 'down' ? 'dv-sub-fill' : 'dv-ink-fill'}" x="${x - 5}" y="${top + h * (1 - v)}" width="10" height="${h * v}" rx="5"/>`;
    b2 += `<circle class="dv-ink-box" cx="${x}" cy="${top + h * (1 - v)}" r="11" stroke-width="3"/>`;
    const ky = top + h * (1 - v);
    b2 += dir === 'down'
      ? `<path class="dv-bad" d="M${x + 26} ${ky + 8} l-8 -12 h16 Z"/>`
      : `<path class="dv-good" d="M${x + 26} ${ky - 8} l-8 12 h16 Z"/>`;
    b2 += `<text class="dv-text-strong" x="${x}" y="${top + h + 28}" text-anchor="middle">${label}</text>`;
    b2 += `<text class="dv-text-small" x="${x}" y="${top + h + 46}" text-anchor="middle">${dir === 'down' ? 'decreased' : 'increased'}</text>`;
  });
  out('figures/tradeoffs-balancing.svg', svg(480, 250, b2, 'Balancing parameters: when screenspace is decreased, the number of pages, abstraction and interaction are increased to compensate.'));
}

/* ------------------------------------------------- design factors (schema) */
{
  const W = 560; const H = 340; const cx = 280; const cy = 170;
  const factors = ['Screenspace', 'Visual design', 'Data', 'Interaction', 'Layout', 'KPIs', 'Information', 'Workspace', 'User'];
  const pts = factors.map((f, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / factors.length;
    return { f, x: cx + Math.cos(a) * 220, y: cy + Math.sin(a) * 130 };
  });
  let body = `<ellipse class="dv-line" cx="${cx}" cy="${cy}" rx="220" ry="130" stroke-width="14" fill="none" opacity="0.7"/>`;
  const pairs = [[0, 7], [0, 3], [1, 6], [1, 4], [2, 6], [2, 8], [3, 7], [4, 6], [5, 8], [3, 1], [8, 6], [7, 2], [5, 0]];
  for (const [a, b] of pairs) {
    const p = pts[a]; const q = pts[b];
    const mx = (p.x + q.x) / 2 + (cy - (p.y + q.y) / 2) * 0.25; const my = (p.y + q.y) / 2 + ((p.x + q.x) / 2 - cx) * 0.1;
    body += `<path class="dv-sub" d="M${p.x} ${p.y} Q${mx} ${my} ${q.x} ${q.y}" stroke-width="1.5" ${R}/>`;
  }
  for (const p of pts) {
    const w = p.f.length * 8 + 24;
    body += `<rect class="dv-tile" x="${p.x - w / 2}" y="${p.y - 15}" width="${w}" height="30" rx="15" stroke-width="1.5"/>`;
    body += `<text class="dv-text-strong" x="${p.x}" y="${p.y + 5}" text-anchor="middle">${p.f}</text>`;
  }
  out('figures/design-factors.svg', svg(W, H, body, 'Dashboard design factors (user, workspace, information, KPIs, layout, interaction, data, visual design, screenspace) all influence each other.'));
}

/* ------------------------------------------------------- process overview */
{
  const stages = [['0', 'Context'], ['1', 'Data'], ['2', 'Structure'], ['3', 'Visuals'], ['4', 'Layout'], ['5', 'Screenspace'], ['6', 'Interaction']];
  const W = 640; const H = 168; const step = (W - 40) / stages.length;
  let body = `<path class="dv-sub" d="M${20 + step / 2} 40 H${W - 20 - step / 2}" stroke-width="2" ${R}/>`;
  const a = 20 + step / 2; const z = W - 20 - step / 2;
  body += `<path class="dv-ink" d="M${z} 96 C${z} 130 ${z - 30} 136 ${W / 2} 136 C${a + 30} 136 ${a} 130 ${a} 98" stroke-width="2" stroke-dasharray="5 4" ${R}/>`;
  body += `<path class="dv-ink" d="M${a - 6} 106 L${a} 96 L${a + 6} 106" stroke-width="2" ${R}/>`;
  body += `<text class="dv-text-small" x="${W / 2}" y="${158}" text-anchor="middle">iterate: revisit earlier stages as decisions change</text>`;
  stages.forEach(([n, label], i) => {
    const x = 20 + step * i + step / 2;
    body += `<circle class="${i === 0 ? 'dv-mark' : 'dv-ink-box'}" cx="${x}" cy="40" r="20" stroke-width="2.5"/>`;
    body += `<text class="dv-num" x="${x}" y="47" font-size="18" text-anchor="middle">${n}</text>`;
    body += `<text class="dv-text" x="${x}" y="80" text-anchor="middle">${label}</text>`;
  });
  out('figures/process-stages.svg', svg(W, H, body, 'The dashboard design process: stage 0 context, then data, structure, visual representations, page layout, screenspace and interaction, iterating back as needed.'));
}

/* ------------------------------------------------------ spot illustrations */
const spot = (name, title, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" class="tcs-foundations-${name}">
  <title>${title}</title>
  <defs>
    <filter id="tcs-foundations-${name}-glow" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="7.5"/></filter>
    <style>
    svg.tcs-foundations-${name}:root{color-scheme:light dark}
    :where(.dark,[data-theme="dark"],[data-tc-theme="dark"]) .tcs-foundations-${name}{color-scheme:dark}
    :where(.light,[data-theme="light"],[data-tc-theme="light"]) .tcs-foundations-${name}{color-scheme:light}
    .tcs-foundations-${name} .tile{fill:light-dark(#ffffff,#2a2a2e);stroke:light-dark(#e4e7ec,rgba(255,255,255,0.1))}
    .tcs-foundations-${name} .line{stroke:light-dark(#e6e9ee,#44464d)}
    .tcs-foundations-${name} .sub-box{fill:light-dark(#ffffff,#2a2a2e);stroke:light-dark(#c9ced6,#5c5f67)}
    .tcs-foundations-${name} .mark{fill:light-dark(#dce8fb,#263a5c);stroke:light-dark(#8fb0e8,#6f93d1)}
    .tcs-foundations-${name} .ink{stroke:light-dark(#2f5ea8,#cfdffb)}
    .tcs-foundations-${name} .ink-fill{fill:light-dark(#2f5ea8,#cfdffb)}
    .tcs-foundations-${name} .glow{fill:light-dark(rgba(120,160,230,0.22),rgba(120,160,230,0.11))}
    </style>
  </defs>
  <ellipse class="glow" cx="131" cy="150" rx="30" ry="9" fill="rgba(120,160,230,0.22)" filter="url(#tcs-foundations-${name}-glow)"/>
  <rect class="tile" x="30" y="48" width="140" height="96" rx="14" fill="#ffffff" stroke="#e4e7ec" stroke-width="2"/>
${inner}
</svg>
`;
const SR = 'stroke-linecap="round" stroke-linejoin="round"';
const spots = {
  'dashboard-process': spot('dashboard-process', 'Dashboard Design Process',
    `  <path class="line" style="stroke-width:5" d="M56 96 H144" fill="none" stroke="#e6e9ee" ${SR}/>
  <circle class="sub-box" cx="56" cy="96" r="12" fill="#ffffff" stroke="#c9ced6" stroke-width="3"/>
  <circle class="sub-box" cx="100" cy="96" r="12" fill="#ffffff" stroke="#c9ced6" stroke-width="3"/>
  <circle class="mark" cx="144" cy="96" r="14" fill="#dce8fb" stroke="#8fb0e8" stroke-width="3.5"/>
  <path class="ink" style="stroke-width:5" d="M137 96 L142 101 L151 91" fill="none" stroke="#2f5ea8" ${SR}/>
  <path class="ink" style="stroke-width:3.5" d="M144 116 C144 128 132 130 100 130 C68 130 56 128 56 114" fill="none" stroke="#2f5ea8" stroke-dasharray="5 6" ${SR}/>
  <path class="ink" style="stroke-width:3.5" d="M50 120 L56 112 L62 120" fill="none" stroke="#2f5ea8" ${SR}/>`),
  'dashboard-tradeoffs': spot('dashboard-tradeoffs', 'Dashboard Design Tradeoffs',
    `  <rect class="line" x="56" y="62" width="8" height="68" rx="4" fill="#e6e9ee" stroke="none" style="fill:light-dark(#e6e9ee,#44464d)"/>
  <rect class="line" x="86" y="62" width="8" height="68" rx="4" fill="#e6e9ee" stroke="none" style="fill:light-dark(#e6e9ee,#44464d)"/>
  <rect class="line" x="116" y="62" width="8" height="68" rx="4" fill="#e6e9ee" stroke="none" style="fill:light-dark(#e6e9ee,#44464d)"/>
  <rect class="line" x="146" y="62" width="8" height="68" rx="4" fill="#e6e9ee" stroke="none" style="fill:light-dark(#e6e9ee,#44464d)"/>
  <circle class="sub-box" cx="60" cy="116" r="10" fill="#ffffff" stroke="#c9ced6" stroke-width="3.5"/>
  <circle class="mark" cx="90" cy="76" r="10" fill="#dce8fb" stroke="#8fb0e8" stroke-width="3.5"/>
  <circle class="mark" cx="120" cy="84" r="10" fill="#dce8fb" stroke="#8fb0e8" stroke-width="3.5"/>
  <circle class="mark" cx="150" cy="72" r="10" fill="#dce8fb" stroke="#8fb0e8" stroke-width="3.5"/>
  <path class="ink" style="stroke-width:4.5" d="M60 82 V100 M54 94 L60 100 L66 94" fill="none" stroke="#2f5ea8" ${SR}/>`),
};

/* ------------------------------------------------------------------- write */
for (const [path, content] of files) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}
for (const [name, content] of Object.entries(spots)) writeFileSync(join(spotDir, `${name}.svg`), content);
console.log(`Wrote ${files.length} figures to public/svgs/data-viz and ${Object.keys(spots).length} spot illustrations.`);
