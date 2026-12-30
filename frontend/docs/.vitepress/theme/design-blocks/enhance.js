/**
 * Brings the rendered blocks to life in the browser: tabs, copy buttons,
 * checklists, live token values, the contrast checker, motion examples and
 * the anatomy outlines. install.js runs it on every page VitePress shows,
 * and runs the function it returns before the next page replaces it.
 *
 * Everything works from the built HTML, so with scripts off a page still
 * reads correctly: tabs show their first panel, details open and close,
 * token values are simply blank.
 */
import { toRgba, contrast, hex, ratioText } from '../../design-blocks/color.js';
import { tokenVar } from '../../design-blocks/util.js';

const CODE_LANG_KEY = 'md-code-lang';
const store = {
  get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => {
    try {
      if (v == null) localStorage.removeItem(k);
      else localStorage.setItem(k, v);
    } catch {
      /* private mode: nothing is kept */
    }
  },
};

/** Shows "Copied" on a button for a moment */
function flash(button, text = 'Copied') {
  const label = button.querySelector('span');
  const before = label ? label.textContent : button.getAttribute('aria-label');
  if (label) label.textContent = text;
  else button.setAttribute('aria-label', text);
  button.dataset.done = '';
  setTimeout(() => {
    if (label) label.textContent = before;
    else button.setAttribute('aria-label', before);
    delete button.dataset.done;
  }, 1500);
}
async function copy(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    flash(button);
  } catch {
    flash(button, 'Copy failed');
  }
}

/** Reads a colour as a CSS variable resolves on `el` (its theme included) */
function colorOf(el, prop = 'background-color') {
  return toRgba(getComputedStyle(el).getPropertyValue(prop), el.ownerDocument);
}

/** A hidden probe in a given colour scheme, for reading a token in light or dark */
function probe(root, scheme) {
  const el = root.ownerDocument.createElement('span');
  el.className = 'md-probe';
  el.dataset.scheme = scheme;
  root.appendChild(el);
  return el;
}

// ---- Anatomy --------------------------------------------------------------

const SIDES = ['right', 'top', 'bottom', 'left'];

function drawAnatomy(figure) {
  const stage = figure.querySelector('.md-anatomy__stage');
  const subject = stage?.querySelector('.md-anatomy__subject');
  if (!subject) return;
  stage.querySelectorAll('.md-anatomy__mark').forEach((m) => m.remove());
  const box = stage.getBoundingClientRect();
  figure.querySelectorAll('.md-anatomy__parts li').forEach((li, i) => {
    const name = li.dataset.part;
    let part = null;
    try {
      part = subject.querySelector(li.dataset.selector ? `.md-preview__mount ${li.dataset.selector}` : `[data-part="${name}"]`);
    } catch {
      // An invalid selector leaves the part unmarked
    }
    if (!part && ['container', 'root'].includes(name)) part = subject.querySelector('.md-preview__mount > *');
    li.toggleAttribute('data-missing', !part);
    if (!part) return;
    const r = part.getBoundingClientRect();
    const mark = stage.ownerDocument.createElement('span');
    mark.className = `md-anatomy__mark md-anatomy__mark--${SIDES[i % 4]}`;
    mark.setAttribute('aria-hidden', 'true');
    for (const [k, v] of Object.entries({ x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height })) mark.style.setProperty(`--${k}`, `${v}px`);
    mark.innerHTML = `<span class="md-anatomy__outline"></span><span class="md-anatomy__leader"></span><span class="md-num">${i + 1}</span>`;
    stage.appendChild(mark);
  });
}

// ---- The blocks -------------------------------------------------------------

export function enhanceBlocks(root) {
  if (!root) return () => {};
  const doc = root.ownerDocument;
  const cleanups = [];
  const on = (el, type, fn, opts) => {
    el.addEventListener(type, fn, opts);
    cleanups.push(() => el.removeEventListener(type, fn, opts));
  };

  // Copy buttons
  on(root, 'click', (e) => {
    const button = e.target.closest('[data-copy], [data-copy-text]');
    if (!button || !root.contains(button)) return;
    if (button.hasAttribute('data-copy-text')) return copy(button.dataset.copyText, button);
    const panel = button.closest('[data-md-codetabs]')?.querySelector('[role=tabpanel]:not([hidden]) code');
    if (panel) copy(panel.textContent, button);
  });

  // Code tabs: one language for the whole site, remembered
  const tabSets = [...root.querySelectorAll('[data-md-codetabs]')];
  const selectLang = (set, lang, focus) => {
    const tabs = [...set.querySelectorAll('[role=tab]')];
    const tab = tabs.find((t) => t.dataset.lang === lang);
    if (!tab) return false;
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      doc.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    }
    if (focus) tab.focus();
    return true;
  };
  const saved = store.get(CODE_LANG_KEY);
  if (saved) tabSets.forEach((set) => selectLang(set, saved));
  for (const set of tabSets) {
    on(set, 'click', (e) => {
      const tab = e.target.closest('[role=tab]');
      if (!tab) return;
      store.set(CODE_LANG_KEY, tab.dataset.lang);
      tabSets.forEach((s) => selectLang(s, tab.dataset.lang, s === set));
    });
    on(set, 'keydown', (e) => {
      const tabs = [...set.querySelectorAll('[role=tab]')];
      const i = tabs.indexOf(doc.activeElement);
      if (i < 0) return;
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next == null) return;
      e.preventDefault();
      const tab = tabs[(next + tabs.length) % tabs.length];
      store.set(CODE_LANG_KEY, tab.dataset.lang);
      tabSets.forEach((s) => selectLang(s, tab.dataset.lang, s === set));
    });
  }

  // Tabs and pickers: arrow keys along the list, Home and End.
  // A side list runs across the top on narrow screens, so it takes both pairs of arrows
  for (const set of root.querySelectorAll('[data-md-tabs]')) {
    const tabs = [...set.querySelectorAll(':scope > [role=tablist] > [role=tab]')];
    const vertical = set.classList.contains('md-tabs--side');
    const select = (tab, focus) => {
      for (const t of tabs) {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        doc.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      }
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      on(tab, 'click', () => select(tab));
      on(tab, 'keydown', (e) => {
        const next = { ArrowRight: i + 1, ArrowLeft: i - 1, ...(vertical && { ArrowDown: i + 1, ArrowUp: i - 1 }), Home: 0, End: tabs.length - 1 }[e.key];
        if (next == null) return;
        e.preventDefault();
        select(tabs[(next + tabs.length) % tabs.length], true);
      });
    });
  }

  // Checklists, kept per page in this browser
  for (const list of root.querySelectorAll('[data-md-checklist]')) {
    const key = `md-checklist:${doc.location?.pathname ?? ''}:${list.dataset.mdChecklist}`;
    const boxes = [...list.querySelectorAll('input[type=checkbox]')];
    const update = () => {
      const done = boxes.filter((b) => b.checked).length;
      list.querySelector('[data-count]').textContent = `${done} of ${boxes.length}`;
      list.style.setProperty('--md-progress', `${(done / boxes.length) * 100}%`);
    };
    const kept = store.get(key);
    if (kept) kept.split('').forEach((c, i) => boxes[i] && (boxes[i].checked = c === '1'));
    update();
    on(list, 'change', () => {
      store.set(key, boxes.map((b) => (b.checked ? '1' : '0')).join(''));
      update();
    });
    on(list.querySelector('[data-reset]'), 'click', () => {
      boxes.forEach((b) => (b.checked = false));
      store.set(key, null);
      update();
    });
  }

  // Questions: expand all, votes, links
  for (const faq of root.querySelectorAll('[data-md-faq]')) {
    const items = [...faq.querySelectorAll('details')];
    const expand = faq.querySelector('[data-expand]');
    const sync = () => {
      const all = items.every((d) => d.open);
      expand.setAttribute('aria-expanded', all);
      expand.textContent = all ? 'Collapse all' : 'Expand all';
    };
    on(expand, 'click', () => {
      const open = !items.every((d) => d.open);
      items.forEach((d) => (d.open = open));
      sync();
    });
    items.forEach((d) => on(d, 'toggle', sync));
    const hash = doc.location?.hash?.slice(1);
    const target = hash && items.find((d) => d.id === hash);
    if (target) target.open = true;
    on(faq, 'click', (e) => {
      const vote = e.target.closest('[data-vote]');
      if (vote) {
        const item = vote.closest('details');
        faq.dispatchEvent(new CustomEvent('md-feedback', { bubbles: true, detail: { question: item.id, helpful: vote.dataset.vote === 'yes' } }));
        vote.closest('[data-vote-area]').textContent = 'Thanks for telling us.';
      }
      const link = e.target.closest('[data-copy-link]');
      if (link) {
        e.preventDefault();
        const url = new URL(link.getAttribute('href'), doc.location?.href);
        copy(url.href, link);
      }
    });
  }

  // Before and after
  for (const fig of root.querySelectorAll('[data-md-ba]')) {
    const range = fig.querySelector('input[type=range]');
    const stage = fig.querySelector('.md-ba__stage');
    const set = () => stage.style.setProperty('--md-ba', `${range.value}%`);
    set();
    on(range, 'input', set);
  }

  // Figures open larger in a dialog
  let dialog;
  on(root, 'click', (e) => {
    const zoom = e.target.closest('[data-md-zoom]');
    if (!zoom) return;
    if (!dialog) {
      dialog = doc.createElement('dialog');
      dialog.className = 'md-zoom-dialog';
      dialog.innerHTML = '<button type="button" class="md-zoom-dialog__close" aria-label="Close">✕</button><img alt="">';
      dialog.addEventListener('click', (ev) => (ev.target === dialog || ev.target.closest('button')) && dialog.close());
      root.appendChild(dialog);
      cleanups.push(() => dialog.remove());
    }
    const img = zoom.querySelector('img');
    Object.assign(dialog.querySelector('img'), { src: img.currentSrc || img.src, alt: img.alt });
    dialog.showModal?.();
  });

  // Glossary tips close with Escape (WCAG 1.4.13)
  on(root, 'keydown', (e) => {
    if (e.key !== 'Escape') return;
    const term = e.target.closest?.('[data-md-term]');
    if (term) term.dataset.dismissed = '';
  });
  on(root, 'focusout', (e) => e.target.closest?.('[data-md-term]')?.removeAttribute('data-dismissed'));
  on(root, 'mouseleave', (e) => e.target.closest?.('[data-md-term]')?.removeAttribute('data-dismissed'), true);

  // Live token values: swatches and token tables
  const fillTokens = () => {
    for (const el of root.querySelectorAll('[data-md-color]')) {
      el.style.setProperty('--md-color', el.dataset.mdColor);
      if (el.dataset.against) el.style.setProperty('--md-against', el.dataset.against);
      const chip = el.querySelector('.md-swatch__chip');
      if (chip) {
        const c = colorOf(chip);
        const out = el.querySelector('[data-value]');
        if (c && out) out.textContent = c[3] < 255 ? `${hex(c)} · ${Math.round((c[3] / 255) * 100)}%` : hex(c);
      }
      const ratios = [];
      for (const scheme of ['light', 'dark']) {
        const swatch = el.querySelector(`.md-token__split [data-scheme=${scheme}]`);
        if (!swatch) continue;
        const c = colorOf(swatch);
        const cell = el.querySelector(`[data-value-${scheme}]`);
        if (c && cell) cell.textContent = hex(c);
        // In the ratio cell, clear of the swatch's own background rule
        const p = probe(el.querySelector('[data-ratio]') ?? el, scheme);
        p.classList.add('md-probe--against');
        const bg = colorOf(p);
        p.remove();
        if (c && bg) ratios.push(contrast(c, bg));
      }
      const ratioCell = el.querySelector('[data-ratio]');
      if (ratioCell && ratios.length)
        ratioCell.innerHTML = ratios
          .map((r) => `<span class="md-ratio md-ratio--${r >= 4.5 ? 'pass' : r >= 3 ? 'large' : 'fail'}">${ratioText(r)}<span aria-hidden="true"> ${r >= 4.5 ? '✓' : r >= 3 ? '◐' : '✕'}</span><span class="md-sr-only"> ${r >= 4.5 ? 'passes AA' : r >= 3 ? 'passes AA for large text only' : 'fails AA'}</span></span>`)
          .join('<span aria-hidden="true"> / </span>');
    }
    // A shadow's value as the browser resolves it, so light-dark() reads as a plain color
    for (const el of root.querySelectorAll('[data-md-shadow-value]')) {
      const p = probe(el, 'light');
      p.style.boxShadow = el.dataset.mdShadowValue;
      const [, color, offsets] = getComputedStyle(p).boxShadow.match(/^(.+?\))\s+([^,]+)$/) ?? [];
      p.remove();
      if (color) el.textContent = `${offsets.replace(/\b0px/g, '0').replace(/ 0$/, '')} ${color}`;
    }
    for (const kind of ['radius', 'shadow']) {
      for (const el of root.querySelectorAll(`[data-md-${kind}]`)) {
        const ref = el.dataset[`md${kind[0].toUpperCase()}${kind.slice(1)}`];
        el.style.setProperty(`--md-${kind}`, ref);
        const name = ref.match(/var\((--[\w-]+)/)?.[1];
        const out = el.querySelector('[data-value]');
        if (name && out) out.textContent = getComputedStyle(el).getPropertyValue(name).trim();
      }
    }
  };
  fillTokens();
  // The app's theme toggle flips .dark on <html>: values follow it
  const themeWatch = new MutationObserver(() => {
    fillTokens();
    root.querySelectorAll('[data-md-contrast]').forEach((t) => t.mdUpdate?.());
  });
  themeWatch.observe(doc.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
  cleanups.push(() => themeWatch.disconnect());

  // Contrast checker
  for (const tool of root.querySelectorAll('[data-md-contrast]')) {
    const stage = tool.querySelector('[data-stage]');
    const inputs = { text: tool.querySelector('[data-input=text]'), bg: tool.querySelector('[data-input=bg]') };
    const known = (name) => {
      const ref = tokenVar(name.trim());
      const v = ref.match(/^var\((--[\w-]+)\)$/)?.[1];
      return !v || getComputedStyle(doc.documentElement).getPropertyValue(v).trim() !== '' ? ref : null;
    };
    const update = () => {
      const fg = known(inputs.text.value);
      const bg = known(inputs.bg.value);
      inputs.text.toggleAttribute('aria-invalid', !fg);
      inputs.bg.toggleAttribute('aria-invalid', !bg);
      if (!fg || !bg) {
        tool.querySelector('[data-ratio]').textContent = '–';
        tool.querySelector('[data-badges]').textContent = 'Unknown token or colour';
        return;
      }
      tool.style.setProperty('--md-fg', fg);
      tool.style.setProperty('--md-bg', bg);
      const sample = tool.querySelector('.md-contrast__sample');
      const r = contrast(colorOf(sample, 'color'), colorOf(stage));
      tool.querySelector('[data-ratio]').textContent = `${ratioText(r)} : 1`;
      const badge = (label, pass) => `<span class="md-badge md-badge--${pass ? 'success' : 'danger'}"><span aria-hidden="true">${pass ? '✓' : '✕'}</span> ${label}<span class="md-sr-only"> ${pass ? 'passes' : 'fails'}</span></span>`;
      tool.querySelector('[data-badges]').innerHTML = badge('AA', r >= 4.5) + badge('AA large', r >= 3) + badge('AAA', r >= 7);
    };
    tool.mdUpdate = update;
    on(tool, 'input', update);
    on(tool, 'click', (e) => {
      const b = e.target.closest('[data-scheme]');
      if (!b || b.getAttribute('role') !== 'radio') return;
      tool.querySelectorAll('[role=radio]').forEach((x) => x.setAttribute('aria-checked', x === b));
      stage.dataset.scheme = b.dataset.scheme;
      update();
    });
    stage.dataset.scheme = 'light';
    update();
  }

  // Motion examples: paused from the start when the reader asks for less motion
  const reduce = doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  for (const fig of root.querySelectorAll('[data-md-motion]')) {
    const d = fig.dataset.duration;
    fig.style.setProperty('--md-motion-duration', /^\d/.test(d) ? d : `var(--tc-${d}, 200ms)`);
    fig.style.setProperty('--md-motion-easing', /^[a-z-]+$/.test(fig.dataset.easing) && !/^ease|^linear$|^step/.test(fig.dataset.easing) ? `var(--tc-${fig.dataset.easing}, ease-out)` : fig.dataset.easing);
    const toggle = fig.querySelector('[data-toggle]');
    const set = (paused) => {
      fig.toggleAttribute('data-paused', paused);
      toggle.setAttribute('aria-pressed', paused);
      toggle.querySelector('span').textContent = paused ? 'Play' : 'Pause';
      toggle.querySelector('svg').innerHTML = paused ? '<path d="M7 4l13 8-13 8z"/>' : '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>';
    };
    set(!!reduce);
    on(toggle, 'click', () => set(!fig.hasAttribute('data-paused')));
  }

  // Anatomy outlines, drawn over the real component once it has laid out
  for (const fig of root.querySelectorAll('[data-md-anatomy]')) {
    const draw = () => drawAnatomy(fig);
    requestAnimationFrame(draw);
    if (doc.defaultView?.ResizeObserver) {
      const ro = new ResizeObserver(draw);
      ro.observe(fig);
      cleanups.push(() => ro.disconnect());
    }
  }

  return () => cleanups.splice(0).forEach((fn) => fn());
}
