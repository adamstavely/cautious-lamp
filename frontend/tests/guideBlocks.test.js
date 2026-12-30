// @vitest-environment node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createMarkdownRenderer } from 'vitepress';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { designBlocks } from '../docs/.vitepress/design-blocks/plugin.js';
import { pagesFrom } from '../docs/.vitepress/design-blocks/pages.js';

// The Markdown blocks behind the guideline pages (docs/README.md)
const docs = path.resolve('docs');
const PAGES = ['index', 'voice-and-tone', 'colors', 'typography', 'spacing', 'shadows', 'accessibility', 'tui-guidance'];
const onWarning = vi.fn();
let md;

beforeAll(async () => {
  md = await createMarkdownRenderer(docs, { config: (m) => m.use(designBlocks, { base: '/guidelines/', appUrl: 'http://app.test/', resolvePage: pagesFrom(docs, { base: '/guidelines/' }), onWarning }) }, '/guidelines/');
});
const render = (src) => {
  const env = { path: path.join(docs, 'test.md'), relativePath: 'test.md', cleanUrls: false };
  return { html: md.render(src, env), env };
};

describe.each(PAGES)('%s', (name) => {
  const src = readFileSync(path.join(docs, `${name}.md`), 'utf8');
  it('has a hero and related pages for the side nav, and leaves no block unrendered', () => {
    onWarning.mockClear();
    const { html, env } = render(src);
    expect(env.frontmatter.hero).toMatchObject({ title: expect.any(String), description: expect.any(String), spot: expect.any(String) });
    expect(env.frontmatter.related.length).toBeGreaterThan(2);
    expect(html).not.toMatch(/^:::/m);
    expect(html).not.toContain('app:/');
    expect(onWarning).not.toHaveBeenCalled();
  });
  it('is Markdown, with no HTML styles or classes of its own', () => {
    const prose = src.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');
    expect(prose).not.toMatch(/\sstyle=|\sclass=|<div|<span|<script/);
  });
});

describe('related', () => {
  it('fills the side nav and keeps cards for narrow screens', () => {
    const { html, env } = render('::: related aside\n- /colors\n- [Tokens](app:/tokens): All of them.\n:::');
    expect(env.frontmatter.related).toEqual([
      { title: 'Colors', href: '/guidelines/colors.html', app: false },
      { title: 'Tokens', href: 'http://app.test/tokens', app: true },
    ]);
    expect(html).toContain('md-related-end');
    expect(html).toContain('href="http://app.test/tokens" target="_self"');
  });
  it('stays a row of cards without "aside"', () => {
    const { html, env } = render('::: related\n- /colors\n:::');
    expect(env.frontmatter?.related).toBeUndefined();
    expect(html).not.toContain('md-related-end');
  });
});

describe('annotated', () => {
  it('numbers the notes, and shows a token in both themes', () => {
    const { html } = render('::: annotated A screen\n```terminal Demo\nready {#1}\n```\n\n1. Action {app-action}: The *main* button\n:::');
    expect(html).toContain('aria-label="A screen"');
    expect(html.match(/class="md-pin"/g)).toHaveLength(2);
    expect(html).toContain('data-md-color="var(--app-action)"');
    expect(html).toContain('<em>main</em>');
  });
  it('shows sizes as bars', () => {
    const { html } = render('::: annotated\nPicture\n\n- 8px: Between buttons\n:::');
    expect(html).toContain('<rect width="8"');
    expect(html).not.toContain('md-pin');
  });
});

describe('tabs', () => {
  it('links tabs to panels, with only the first shown', () => {
    const { html } = render('::: tabs Parts\n### One {eye}\nA\n\n### Two\nB\n:::');
    const ids = [...html.matchAll(/aria-controls="([^"]+)"/g)].map((m) => m[1]);
    expect(ids).toHaveLength(2);
    ids.forEach((id) => expect(html).toContain(`role="tabpanel" id="${id}"`));
    expect(html.match(/role="tabpanel"[^>]* hidden/g)).toHaveLength(1);
  });
  it('gives tones a word as well as a bar', () => {
    const { html } = render('::: tone-picker\n### Bad news\nBe kind.\n> We’re sorry.\n- Upfront: 75\n- Warm: 40\n- Bold: 15\n- Where it appears: Email, Chat\n:::');
    expect([...html.matchAll(/<span>(Strong|Moderate|Light)<\/span>/g)].map((m) => m[1])).toEqual(['Strong', 'Moderate', 'Light']);
    expect(html).toContain('<li>Chat</li>');
  });
});

describe('terminal', () => {
  it('escapes output and colors only known marks', () => {
    const { html } = render('```terminal\n{ok|done} <b> {nope|x}\n```');
    expect(html).toContain('<span class="md-term-ok">done</span> &lt;b&gt; {nope|x}');
  });
});
