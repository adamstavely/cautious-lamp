/**
 * The design system's Markdown blocks, as a markdown-it plugin for VitePress.
 *
 *   // docs/.vitepress/config.js
 *   import { designBlocks } from './design-blocks/plugin.js'
 *   export default defineConfig({
 *     markdown: { config: (md) => md.use(designBlocks, { glossary, resolvePage, askLink }) },
 *   })
 *
 * What it adds to every page:
 *   ::: name … :::        container blocks (callouts, do/don't, faq, anatomy…)   blocks.js
 *   ```name … ```         fenced blocks (swatches, tokens, preview, tool…)       blocks.js
 *   [[term]] :badge[Beta] [^source]                                              inline
 *   ![alt](src "caption") a captioned image becomes a figure
 *   ::: annotated, tabs, cards…  blocks for guideline pages                 guide-blocks.js
 *   ::: hero … :::        the page hero, read into frontmatter.hero               hero.js
 *   [^id]: …              citations, listed under "Sources"                      sources.js
 *
 * VitePress's own containers (::: details, ::: code-group, ::: raw, ::: v-pre)
 * keep working. Its ::: tip, ::: info, ::: warning and ::: danger render as
 * this site's callouts, so old and new pages look the same.
 */
import { containerBlocks, fenceBlocks, renderRules, RULE_NAMES, INLINE, renderTerm, renderBadge, renderFootnote, renderFigure, unwrapFigures, newState } from './blocks.js';
import { guideContainers, guideFences } from './guide-blocks.js';
import { parseHero } from './hero.js';
import { parseSources, renderSources, PLACEHOLDER } from './sources.js';

const OPEN = /^:::[ \t]*([a-z][\w-]*)(?:[ \t]+(.*?))?[ \t]*$/;
const CLOSE = /^:::[ \t]*$/;
const FENCE = /^(`{3,}|~{3,})/;

/**
 * "app:/tokens" is a page of the app, outside this site. target="_self" makes
 * VitePress's router leave the link alone.
 */
export const appHref = (href, appUrl = '') => href.replace(/^app:(?=\/)/, appUrl.replace(/\/$/, ''));
const appLinks = (html, appUrl) =>
  html.replace(/<a ([^>]*?)href="(app:\/[^"]*)"([^>]*)>/g, (_, before, href, after) => `<a ${`${before}${after}`.replace(/\s*(target|rel)="[^"]*"/g, '').trim()} href="${appHref(href, appUrl)}" target="_self">`.replace('<a  ', '<a '));

/**
 * @param {import('markdown-it').default} md
 * @param {object} [options]
 * @param {string} [options.base] The site's base, as in config.js ("/guidelines/"): added to site links in blocks
 * @param {Record<string, string | {definition: string, term?: string, href?: string}>} [options.glossary] Terms for [[term]]
 * @param {string} [options.appUrl] Where the app is, for app:/ links: empty when it shares this site's address
 * @param {string} [options.glossaryPath] Where a term links when it has no href of its own, e.g. "/glossary"
 * @param {(path: string) => ({title?: string, description?: string, spot?: string} | undefined)} [options.resolvePage]
 *   Title, description and spot for ::: related cards
 * @param {(title: string) => string | undefined} [options.resolveTitle] A path for a ::: choose answer named only by title
 * @param {{href: string, label: string}} [options.askLink] The "Question not here?" link under ::: faq
 * @param {Record<string, string>} [options.previews] Named previews for "::: anatomy <name>" with no preview of its own
 * @param {Record<string, string[]>} [options.tokenGroups] Extra token groups for ```tokens <group>
 * @param {string} [options.contrastAgainst] The background token contrast is measured on (default surface-base)
 * @param {Record<string, string>} [options.toolLinks] e.g. { 'contrast-checker': '/tools/color-contrast-checker' }
 * @param {(warning: string, page: string) => void} [options.onWarning] Unknown glossary terms and the like (default: console.warn)
 */
export function designBlocks(md, options = {}) {
  const containers = { ...containerBlocks(options), ...guideContainers(options) };
  const fences = { ...fenceBlocks(options), ...guideFences(options) };
  const warn = options.onWarning ?? ((w, page) => console.warn(`[design-blocks] ${page ? `${page}: ` : ''}${w}`));

  /** Helpers the blocks use to render their own Markdown, inside this page */
  const helpers = (env) => ({
    inline: (text) => md.renderInline(String(text ?? ''), env),
    block: (text) => md.render(String(text ?? ''), env),
    code(text, lang) {
      const ticks = '`'.repeat(Math.max(3, ...[...String(text).matchAll(/`{3,}/g)].map((m) => m[0].length + 1)));
      // The vue highlighter only reads whole files; a snippet of template needs vue-html
      if (lang === 'vue' && !/^<(template|script|style)\b/m.test(text)) lang = 'vue-html';
      return md.render(`${ticks}${lang}\n${text}\n${ticks}\n`, env);
    },
    uid: (prefix) => `${prefix}-${++env.designBlocks.ids}`,
    /** Pages for the side nav's Related list */
    relate: (pages) => env.designBlocks.related.push(...pages),
  });

  // ---- ::: containers -------------------------------------------------------

  function containerRule(state, startLine, endLine, silent) {
    const text = (n) => state.src.slice(state.bMarks[n] + state.tShift[n], state.eMarks[n]);
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    const open = OPEN.exec(text(startLine));
    if (!open || !(containers[open[1]] || RULE_NAMES.includes(open[1]))) return false;
    if (silent) return true;

    /** The line that closes the block opened at `from`, skipping code fences and nested blocks */
    const closeOf = (from) => {
      let depth = 0;
      let fence = null;
      for (let n = from + 1; n < endLine; n++) {
        const t = text(n);
        const f = FENCE.exec(t);
        if (fence) {
          if (f && t.startsWith(fence) && !t.slice(fence.length).trim()) fence = null;
          continue;
        }
        if (f) fence = f[1];
        else if (OPEN.test(t)) depth++;
        else if (CLOSE.test(t)) {
          if (!depth) return n;
          depth--;
        }
      }
      return -1;
    };
    const take = (n) => {
      const m = OPEN.exec(text(n));
      const close = closeOf(n);
      if (close < 0) return null;
      const body = state.src.slice(state.bMarks[n + 1], state.bMarks[close]).replace(/\n$/, '');
      return { name: m[1], args: (m[2] ?? '').trim(), body, close };
    };

    const first = take(startLine);
    if (!first) return false;
    const h = helpers(state.env);
    let last = first.close;
    let html;
    if (RULE_NAMES.includes(first.name)) {
      // ::: do and ::: dont in a row become one side-by-side pair
      const members = [first];
      for (;;) {
        let n = last + 1;
        while (n < endLine && state.isEmpty(n)) n++;
        const next = n < endLine && OPEN.exec(text(n));
        if (!next || !RULE_NAMES.includes(next[1])) break;
        const member = take(n);
        if (!member) break;
        members.push(member);
        last = member.close;
      }
      html = renderRules(members, h);
    } else {
      html = containers[first.name](first.args, first.body, h);
    }
    const token = state.push('html_block', '', 0);
    token.content = `${html}\n`;
    token.map = [startLine, last + 1];
    state.line = last + 1;
    return true;
  }
  // Ahead of VitePress's own containers, so ::: tip and the like render as callouts
  const ruleNames = md.block.ruler.__rules__.map((r) => r.name);
  const anchor = ruleNames.find((n) => n.startsWith('container_')) ?? 'fence';
  md.block.ruler.before(anchor, 'design_blocks', containerRule, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });

  // ---- ``` fenced blocks ----------------------------------------------------

  const fence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, idx, opts, env, self) => {
    const [name, ...args] = tokens[idx].info.trim().split(/\s+/);
    if (fences[name]) return `${fences[name](args.join(' '), tokens[idx].content.replace(/\n$/, ''), helpers(env))}\n`;
    return fence(tokens, idx, opts, env, self);
  };

  // ---- Inline: [[term]], :badge[…], [^source] -------------------------------

  const inlineRule = (name, re, render, when = () => true) => (state, silent) => {
    const m = re.exec(state.src.slice(state.pos));
    if (!m || !when(m, state.env)) return false;
    if (!silent) state.push('html_inline', '', 0).content = render(m, state.env);
    state.pos += m[0].length;
    return true;
  };
  md.inline.ruler.before('link', 'design_term', inlineRule('term', INLINE.term, (m, env) => renderTerm(m[1].trim(), (m[2] ?? m[1]).trim(), options, env.designBlocks, helpers(env).uid)));
  md.inline.ruler.before('link', 'design_badge', inlineRule('badge', INLINE.badge, (m) => renderBadge(m[1], m[2].trim())));
  md.inline.ruler.before('link', 'design_footnote', inlineRule('footnote', INLINE.footnote, (m, env) => renderFootnote(m[1], env.designBlocks), (m, env) => env.designBlocks?.sources.has(m[1])));

  // Headings: badges stay out of the outline and the heading's anchor
  const textOf = md.renderer.renderInlineAsText?.bind(md.renderer);
  if (textOf) {
    md.renderer.renderInlineAsText = (tokens, opts, env) => textOf(tokens.filter((t) => !(t.type === 'html_inline' && t.content.includes('md-badge'))), opts, env);
  }

  // ---- Captioned images become figures ----------------------------------------

  const image = md.renderer.rules.image;
  md.renderer.rules.image = (tokens, idx, opts, env, self) => {
    const token = tokens[idx];
    const caption = token.attrGet('title');
    if (!caption) return image(tokens, idx, opts, env, self);
    token.attrs = token.attrs.filter(([k]) => k !== 'title');
    token.attrSet('loading', 'lazy');
    return renderFigure(image(tokens, idx, opts, env, self), token.content, caption);
  };

  // ---- The page: hero, sources ---------------------------------------------------

  const render = md.render.bind(md);
  md.render = (src, env = {}) => {
    // Blocks render their own Markdown with this same env: only the page itself is prepared
    if (env.designBlocks) return unwrapFigures(render(src, env));
    env.designBlocks = newState();
    let [markdown, hero] = parseHero(src);
    if (hero) {
      // The hero is the page's title: a "# Title" right after it would repeat it
      markdown = markdown.replace(/^(---\r?\n[\s\S]*?\r?\n---[ \t]*\r?\n)?(\s*)#[ \t]+(.+)\r?\n/, (all, fm = '', space, title) => {
        hero.title ||= title.trim();
        return fm + space;
      });
    }
    markdown = parseSources(markdown, env.designBlocks);
    let html = unwrapFigures(render(markdown, env));
    html = html.replace(PLACEHOLDER, () => renderSources(env.designBlocks));
    if (hero) {
      env.frontmatter = { ...env.frontmatter, hero, title: env.frontmatter?.title ?? hero.title };
      env.designBlocks.hero = hero;
    }
    if (env.designBlocks.related.length) env.frontmatter = { ...env.frontmatter, related: env.designBlocks.related.map((p) => ({ title: p.title, href: appHref(p.href, options.appUrl), app: p.href.startsWith('app:') })) };
    html = appLinks(html, options.appUrl);
    for (const w of env.designBlocks.warnings) warn(w, env.relativePath);
    return html;
  };
}
