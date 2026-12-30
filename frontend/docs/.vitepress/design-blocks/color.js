/**
 * WCAG 2.x contrast. Colours are read in the browser through a 1×1 canvas, so
 * any CSS colour the tokens produce (hex, rgb, oklch, color-mix…) works.
 */

/** [r, g, b, a] in 0–255 for any CSS colour, or null */
export function toRgba(css, doc = globalThis.document) {
  const canvas = doc?.createElement?.('canvas');
  const ctx = canvas?.getContext?.('2d', { willReadFrequently: true });
  if (!ctx) return parseRgb(css);
  canvas.width = canvas.height = 1;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = '#000';
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  return [...ctx.getImageData(0, 0, 1, 1).data];
}

/** Fallback for environments without a canvas (tests): hex and rgb() only */
export function parseRgb(css) {
  const s = String(css).trim();
  let m = s.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    const n = h.match(/../g).map((x) => parseInt(x, 16));
    return [n[0], n[1], n[2], n.length > 3 ? n[3] : 255];
  }
  m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i);
  if (m) {
    const a = m[4] == null ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return [+m[1], +m[2], +m[3], Math.round(a * 255)];
  }
  return null;
}

/** A translucent colour flattened onto its background */
export const over = (fg, bg) => {
  const a = fg[3] / 255;
  return [0, 1, 2].map((i) => Math.round(fg[i] * a + bg[i] * (1 - a))).concat(255);
};

export function luminance([r, g, b]) {
  const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Contrast ratio of two rgba colours, 1–21 */
export function contrast(fg, bg) {
  const solidBg = bg[3] < 255 ? over(bg, [255, 255, 255, 255]) : bg;
  const solidFg = fg[3] < 255 ? over(fg, solidBg) : fg;
  const [a, b] = [luminance(solidFg), luminance(solidBg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

export const hex = ([r, g, b]) => '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('');

/** "6.4" — rounded down, so a pair shown as 4.5 really passes */
export const ratioText = (r) => (Math.floor(r * 10) / 10).toFixed(1);

/** AA verdict for text: pass at 4.5, large text only at 3 */
export const verdict = (r) => (r >= 4.5 ? 'pass' : r >= 3 ? 'large' : 'fail');
