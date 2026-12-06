// Toolcraft tools: the catalog credits Toolcraft, the Tools page links each
// tool to its own address in a new tab (or says it isn't built), and the dev
// servers serve the tools from their own origin.
import { nextTick } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mountView } from './helpers/mountView.js';
import Tools from '../src/views/Tools.vue';
import catalog from '../src/data/toolcraftCatalog.json';
import { createToolServer, resolveToolFile, toolcraftMiddleware } from '../toolcraftHosting.js';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { findTool, isToolBuilt, toolOrigin, toolUrl, toolcraftCredit } from '../src/services/toolcraftTools.js';

vi.mock('../src/components/DocumentationDrawer.vue', () => ({ default: { render: () => null } }));

const TOOL = 'mesh-gradient';

// Answer like a built tool's stamp
const stampFor = (id) => new Response(JSON.stringify({ id, commit: 'abc' }), { headers: { 'content-type': 'application/json' } });
const html = (body) => new Response(body, { headers: { 'content-type': 'text/html' } });
const idFromUrl = (url) => String(url).match(/\/toolcraft\/([^/]+)\//)[1];
globalThis.originalFetch ??= globalThis.fetch;
beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async (url) => stampFor(idFromUrl(url))));
});

// What a sighted user reads: screen-reader-only text removed, spaces collapsed
function visibleText(root) {
  const copy = root.cloneNode(true);
  copy.querySelectorAll('.sr-only, style').forEach((node) => node.remove());
  return copy.textContent.replace(/\s+/g, ' ');
}

const mounted = [];
afterEach(() => {
  mounted.splice(0).forEach((unmount) => unmount());
  vi.unstubAllGlobals();
});
async function mountTools() {
  const view = await mountView(Tools, { path: '/tools', routes: [{ path: '/tools', component: Tools }] });
  mounted.push(view.unmount);
  await new Promise((resolve) => setTimeout(resolve, 0));
  await nextTick();
  return view.vm.$el.parentElement;
}

describe('the catalog', () => {
  it('credits Toolcraft by Pixel Point, with its license and the exact upstream source', () => {
    const tool = findTool(TOOL);
    expect(tool.credit).toMatchObject({ name: 'Toolcraft', by: 'Pixel Point', url: 'https://toolcraft.sh', license: 'MIT', example: TOOL });
    expect(tool.credit.licenseUrl).toMatch(/^https:\/\/github\.com\/pixel-point\/toolcraft\/.+LICENSE/);
    expect(tool.credit.sourceUrl).toBe(`https://github.com/pixel-point/toolcraft/tree/${tool.upstream.commit}/examples/${TOOL}`);
    expect(catalog.tools.every((t) => t.credit?.name === 'Toolcraft')).toBe(true);
  });

  it('credits Toolcraft once for all the tools, linking their shared source folder once', () => {
    const credit = toolcraftCredit();
    expect(credit).toMatchObject({ name: 'Toolcraft', license: 'MIT' });
    const { commit } = findTool(TOOL).upstream;
    expect(credit.sources).toEqual([
      expect.objectContaining({ label: 'the Toolcraft examples', url: `https://github.com/pixel-point/toolcraft/tree/${commit}/examples` }),
    ]);
    // One tool alone links its own example
    expect(toolcraftCredit([findTool(TOOL)]).sources).toEqual([
      expect.objectContaining({ label: 'the mesh-gradient example', url: findTool(TOOL).credit.sourceUrl }),
    ]);
    expect(toolcraftCredit([])).toBeNull();
  });

  it('lists every Toolcraft example, each with its exact upstream source', () => {
    expect(catalog.tools.length).toBe(27);
    const ids = catalog.tools.map((tool) => tool.id);
    expect(new Set(ids).size).toBe(ids.length);
    catalog.tools.forEach((tool) => {
      expect(tool.src).toBe(`/toolcraft/${tool.id}/`);
      expect(tool.credit.sourceUrl).toBe(`${tool.upstream.repository}/tree/${tool.upstream.commit}/${tool.upstream.path}`);
    });
  });
});

describe('the tool origin', () => {
  it('opens a tool on a configured separate origin', () => {
    const origin = toolOrigin({ VITE_TOOLCRAFT_ORIGIN: 'https://tools.example.gov/' }, 'https://design.example.gov');
    expect(origin).toBe('https://tools.example.gov');
    expect(toolUrl(findTool(TOOL), origin)).toBe('https://tools.example.gov/toolcraft/mesh-gradient/');
  });

  it("refuses this app's own origin or a bad value, using this app's server instead", () => {
    expect(toolOrigin({ VITE_TOOLCRAFT_ORIGIN: 'https://design.example.gov' }, 'https://design.example.gov')).toBeNull();
    expect(toolOrigin({ VITE_TOOLCRAFT_ORIGIN: 'not a url' }, 'https://design.example.gov')).toBeNull();
    expect(toolOrigin({}, 'https://design.example.gov')).toBeNull();
    expect(toolUrl(findTool(TOOL), null)).toBe('/toolcraft/mesh-gradient/');
  });

  it("knows a built tool by its build stamp, not the dev server's fallback page, another tool's stamp, a 404 or no server", async () => {
    const tool = findTool(TOOL);
    const seen = [];
    expect(await isToolBuilt(tool, 'https://tools.example.gov', async (url) => { seen.push(url); return stampFor(TOOL); })).toBe(true);
    expect(seen).toEqual(['https://tools.example.gov/toolcraft/mesh-gradient/toolcraft-build.json']);
    expect(await isToolBuilt(tool, null, async () => html('<div id="app"></div>'))).toBe(false);
    expect(await isToolBuilt(tool, null, async () => stampFor('dither-lab'))).toBe(false);
    expect(await isToolBuilt(tool, null, async () => new Response('{}', { status: 404 }))).toBe(false);
    expect(await isToolBuilt(tool, null, async () => { throw new TypeError('Failed to fetch'); })).toBe(false);
  });
});

describe('the dev server', () => {
  const serve = (url) => {
    const headers = {};
    const req = { url };
    toolcraftMiddleware(req, { setHeader: (name, value) => { headers[name] = value; } }, () => {});
    return { url: req.url, headers };
  };

  it("lets other origins read the tools' files (to check a tool is built), and nothing else", () => {
    expect(serve('/toolcraft/mesh-gradient/assets/app.js')).toEqual({
      url: '/toolcraft/mesh-gradient/assets/app.js',
      headers: { 'Access-Control-Allow-Origin': '*' },
    });
    expect(serve('/api/v1/palettes').headers).toEqual({});
  });

  it("serves a tool's folder as its index.html (the tool's router runs under that folder)", () => {
    expect(serve('/toolcraft/mesh-gradient/').url).toBe('/toolcraft/mesh-gradient/index.html');
    expect(serve('/toolcraft/mesh-gradient').url).toBe('/toolcraft/mesh-gradient/index.html');
    expect(serve('/toolcraft/mesh-gradient/?v=2').url).toBe('/toolcraft/mesh-gradient/index.html?v=2');
    expect(serve('/toolcraft/../secret/').url).toBe('/toolcraft/../secret/');
  });

  it("serves the tools' own origin only from public/toolcraft", async () => {
    const root = mkdtempSync(path.join(tmpdir(), 'toolcraft-'));
    mkdirSync(path.join(root, 'toolcraft/demo'), { recursive: true });
    writeFileSync(path.join(root, 'toolcraft/demo/index.html'), '<meta name="toolcraft-app-title">');
    writeFileSync(path.join(root, 'secret.txt'), 'no');

    expect(resolveToolFile(root, '/toolcraft/demo/')).toBe(path.join(root, 'toolcraft/demo/index.html'));
    expect(resolveToolFile(root, '/toolcraft/demo/index.html?x=1')).toBe(path.join(root, 'toolcraft/demo/index.html'));
    expect(resolveToolFile(root, '/secret.txt')).toBeNull();
    expect(resolveToolFile(root, '/toolcraft/../secret.txt')).toBeNull();
    expect(resolveToolFile(root, '/toolcraft/%2e%2e/secret.txt')).toBeNull();
    expect(resolveToolFile(root, '/toolcraft/demo/missing.js')).toBeNull();

    const server = createToolServer(root);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const base = `http://127.0.0.1:${server.address().port}`;
    try {
      const ok = await globalThis.originalFetch(`${base}/toolcraft/demo/`);
      expect(ok.status).toBe(200);
      expect(ok.headers.get('access-control-allow-origin')).toBe('*');
      expect(ok.headers.get('content-type')).toContain('text/html');
      expect((await globalThis.originalFetch(`${base}/secret.txt`)).status).toBe(404);
    } finally {
      server.close();
    }
  });
});

describe('the Tools page', () => {
  it('links each Toolcraft tool to its own address in a new tab, credited', async () => {
    const root = await mountTools();
    const card = [...root.querySelectorAll('a')].find((a) => a.textContent.includes('Mesh gradient'));
    expect(card.getAttribute('href')).toBe(toolUrl(findTool(TOOL)));
    expect(card.getAttribute('target')).toBe('_blank');
    expect(card.getAttribute('rel')).toContain('noopener');

    // Credited once, in the section's subtitle, not on every card
    const subtitle = visibleText(root.querySelector('.toolcraft-credit').closest('p'));
    expect(subtitle).toContain('Creative tools, built with Toolcraft by Pixel Point under the MIT license, from the Toolcraft examples. Each one opens in a new tab.');
    expect(root.querySelectorAll('.toolcraft-credit')).toHaveLength(1);
    expect(visibleText(card)).not.toContain('Pixel Point');
    const links = [...root.querySelectorAll('.toolcraft-credit a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(expect.arrayContaining(['https://toolcraft.sh', findTool(TOOL).credit.licenseUrl, toolcraftCredit().sources[0].url]));
    expect(root.querySelectorAll('a a')).toHaveLength(0);
  });

  it("says a tool isn't built instead of linking to it", async () => {
    fetch.mockImplementation(async () => html('<div id="app"></div>'));
    const root = await mountTools();
    expect(visibleText(root)).toContain('Not built yet: run npm run tools:build');
    expect([...root.querySelectorAll('a')].some((a) => a.textContent.includes('Mesh gradient'))).toBe(false);
  });

  it('has no Tool builder or remixes', async () => {
    const text = visibleText(await mountTools());
    expect(text).not.toContain('Tool builder');
    expect(text).not.toMatch(/remix/i);
  });
});
