/**
 * Toolcraft tools in the design system.
 *
 * A tool lives in toolcraft-tools/<id>/ (a React app built with Toolcraft) and
 * is built into public/toolcraft/<id>/ by toolcraft-tools/build.mjs, which
 * also writes the catalog this file reads. The Tools page links to each tool,
 * which opens in a new tab.
 */
import catalog from '../data/toolcraftCatalog.json';

/**
 * Where the built tools are served from: VITE_TOOLCRAFT_ORIGIN (e.g.
 * https://tools.example.gov; in dev the Vite plugin serves the tools on their
 * own port and sets it), or null for this app's own server.
 *
 * A separate origin keeps a tool away from this app's storage, cookies and API
 * key, so a configured origin equal to this app's is ignored.
 */
export function toolOrigin(env = import.meta.env, appOrigin = globalThis.location?.origin) {
  const raw = typeof env?.VITE_TOOLCRAFT_ORIGIN === 'string' ? env.VITE_TOOLCRAFT_ORIGIN.trim() : '';
  if (!raw) return null;
  try {
    const origin = new URL(raw).origin;
    return origin !== 'null' && origin !== appOrigin ? origin : null;
  } catch {
    return null;
  }
}

export const toolcraftTools = catalog.tools;

export function findTool(id) {
  return toolcraftTools.find((tool) => tool.id === id) ?? null;
}

/** The tool's own address, opened in a new tab */
export function toolUrl(tool, origin = toolOrigin()) {
  return `${origin ?? ''}${tool.src}`;
}

/** Written into each built tool's folder by toolcraft-tools/build.mjs */
export const BUILD_STAMP = 'toolcraft-build.json';

/**
 * Whether the tool has been built: its folder holds the build's stamp for this
 * tool. (A dev server may answer a missing file with this app's own
 * index.html, which isn't the stamp.) The tools' server allows reading from
 * any origin.
 */
export async function isToolBuilt(tool, origin = toolOrigin(), fetchImpl = globalThis.fetch) {
  try {
    const response = await fetchImpl(`${toolUrl(tool, origin)}${BUILD_STAMP}`, { cache: 'no-store', mode: 'cors' });
    if (!response.ok) return false;
    const stamp = JSON.parse(await response.text());
    return stamp?.id === tool.id;
  } catch {
    return false;
  }
}

/**
 * The Toolcraft credit and license, once, with where the tools' source is:
 * shown under the tools, since a card (one link) can only carry a plain-text
 * credit. Tools from the same repository and commit share one source link, to
 * the folder that holds them (the examples folder).
 */
export function toolcraftCredit(tools = toolcraftTools) {
  if (!tools.length) return null;
  const { name, by, url, license, licenseUrl } = tools[0].credit;
  const groups = new Map();
  tools.forEach(({ upstream }) => {
    const key = `${upstream.repository}@${upstream.commit}`;
    const folder = upstream.path.split('/').slice(0, -1).join('/');
    const group = groups.get(key) ?? { upstream, folders: new Set(), count: 0 };
    group.folders.add(folder);
    group.count += 1;
    groups.set(key, group);
  });
  const sources = [...groups.values()].map(({ upstream, folders, count }) => {
    const folder = folders.size === 1 ? [...folders][0] : '';
    return {
      id: `${upstream.repository}@${upstream.commit}/${folder}`,
      label: count === 1 ? `the ${upstream.path.split('/').pop()} example` : `the Toolcraft ${folder || 'repository'}`,
      url: `${upstream.repository}/tree/${upstream.commit}/${count === 1 ? upstream.path : folder}`.replace(/\/$/, ''),
    };
  });
  return { name, by, url, license, licenseUrl, sources };
}
