/**
 * Serves the Toolcraft tools built into public/toolcraft/<id>/ (see
 * toolcraft-tools/README.md for what a production host must do). The Tools
 * page opens each tool in a new tab.
 *
 * In `vite` dev and `vite preview` the tools get their own origin,
 * http://localhost:5175 by default, and VITE_TOOLCRAFT_ORIGIN is set to it
 * unless it's already set. Being cross-origin keeps a tool away from this
 * app's storage and API key.
 *
 * The app's own server also answers /toolcraft/, for when no tool origin is
 * set: the folder URL serves the tool's index.html.
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';

export const DEFAULT_TOOLCRAFT_PORT = 5175;
// Marks VITE_TOOLCRAFT_ORIGIN as set by this plugin, which Vite re-runs on a restart
const SET_BY_PLUGIN = 'TOOLCRAFT_ORIGIN_SET_BY_PLUGIN';

const TOOL_FOLDER = /^\/toolcraft\/([a-z0-9][a-z0-9-]*)\/?$/;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
};

/** `/toolcraft/<id>` and `/toolcraft/<id>/` -> that tool's index.html; other paths unchanged */
export function toolcraftPath(urlPath) {
  const folder = urlPath.match(TOOL_FOLDER);
  return folder ? `/toolcraft/${folder[1]}/index.html` : urlPath;
}

/** For the app's own server: tools served without an origin of their own */
export function toolcraftMiddleware(req, res, next) {
  if (req.url?.startsWith('/toolcraft/')) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    const [pathname, query = ''] = req.url.split('?');
    req.url = toolcraftPath(pathname) + (query ? `?${query}` : '');
  }
  next();
}

/** The file a request maps to under `root`, or null (outside /toolcraft/, missing, or escaping root) */
export function resolveToolFile(root, url) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(url, 'http://x').pathname);
  } catch {
    return null;
  }
  if (!pathname.startsWith('/toolcraft/')) return null;
  const file = path.resolve(root, `.${toolcraftPath(pathname)}`);
  if (!file.startsWith(path.resolve(root, 'toolcraft') + path.sep)) return null;
  return existsSync(file) && statSync(file).isFile() ? file : null;
}

/** A small static server for the tools' own origin; readable from any origin, so the Tools page can check a tool is built */
export function createToolServer(root) {
  return createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-store');
    const file = resolveToolFile(root, req.url ?? '/');
    if (!file || (req.method !== 'GET' && req.method !== 'HEAD')) {
      res.writeHead(file ? 405 : 404, { 'Content-Type': 'text/plain' });
      res.end(file ? 'Method not allowed' : 'Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    if (req.method === 'HEAD') res.end();
    else createReadStream(file).pipe(res);
  });
}

export function toolcraftHosting({ port = DEFAULT_TOOLCRAFT_PORT, host = 'localhost' } = {}) {
  let toolServer = null;
  let enabled = false;
  let root = null;

  const start = (httpServer, logger) => {
    if (!enabled || toolServer) return;
    toolServer = createToolServer(root);
    toolServer.on('error', (error) => {
      logger.error(`Toolcraft tools: couldn't serve on ${host}:${port} (${error.message}). Set VITE_TOOLCRAFT_ORIGIN or free the port.`);
    });
    toolServer.listen(port, host, () => logger.info(`  ➜  Toolcraft tools: http://${host}:${port}/toolcraft/`));
    httpServer?.once('close', () => toolServer?.close());
  };

  return {
    name: 'toolcraft-hosting',
    config(_, { command }) {
      const origin = `http://${host}:${port}`;
      // An origin this plugin set before a server restart is still ours to serve.
      const ours = process.env[SET_BY_PLUGIN] === origin;
      // Not in unit tests, not for builds, and not when an origin is configured.
      if (process.env.VITEST || command !== 'serve' || (process.env.VITE_TOOLCRAFT_ORIGIN && !ours)) return;
      enabled = true;
      // Read by Vite's env loading, which runs after this hook
      process.env.VITE_TOOLCRAFT_ORIGIN = origin;
      process.env[SET_BY_PLUGIN] = origin;
    },
    configureServer(server) {
      root = server.config.publicDir;
      server.middlewares.use(toolcraftMiddleware);
      start(server.httpServer, server.config.logger);
    },
    configurePreviewServer(server) {
      root = server.config.build.outDir && path.resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use(toolcraftMiddleware);
      start(server.httpServer, server.config.logger);
    },
  };
}
