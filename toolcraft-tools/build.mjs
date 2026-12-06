#!/usr/bin/env node
/**
 * Builds the Toolcraft tools into the design-system frontend.
 *
 * Each toolcraft-tools/<id>/tool.json names a Toolcraft example at a pinned
 * upstream commit. The tools are used as shipped, so their source isn't kept
 * in this repository: for each tool this script
 *  - fetches the upstream commit into toolcraft-tools/.cache/ (git-ignored),
 *  - installs the example's dependencies with its own lockfile (npm, or pnpm 10),
 *  - builds it with Vite, served from /toolcraft/<id>/, into
 *    frontend/public/toolcraft/<id>/ (git-ignored).
 * Then it writes frontend/src/data/toolcraftCatalog.json from all the
 * tool.json files, which the Tools page reads.
 *
 *   node toolcraft-tools/build.mjs                  build every tool
 *   node toolcraft-tools/build.mjs mesh-gradient    build some tools (the catalog still lists all)
 *   node toolcraft-tools/build.mjs --catalog        only rewrite the catalog
 *   node toolcraft-tools/build.mjs --jobs 2         tools built at once (default 4)
 *
 * A tool that fails to build is reported and the others still build; the Tools
 * page says a tool isn't built instead of linking to it.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const cacheRoot = path.join(here, '.cache');
const publicRoot = path.join(repoRoot, 'frontend/public/toolcraft');
const catalogPath = path.join(repoRoot, 'frontend/src/data/toolcraftCatalog.json');

const args = process.argv.slice(2);
const catalogOnly = args.includes('--catalog');
const jobsAt = args.indexOf('--jobs');
const jobs = Math.max(1, Number(jobsAt >= 0 ? args[jobsAt + 1] : 4) || 4);
const only = args.filter((arg, index) => !arg.startsWith('--') && (jobsAt < 0 || index !== jobsAt + 1));

const PNPM = 'pnpm@10.34.9';
const BUILD_STAMP = 'toolcraft-build.json';
const ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const COMMIT = /^[0-9a-f]{40}$/;
const STATUSES = new Set(['official', 'experimental']);

function readTool(dir) {
  const file = path.join(here, dir, 'tool.json');
  if (!existsSync(file)) return null;
  const tool = JSON.parse(readFileSync(file, 'utf8'));
  const problems = [];
  if (tool.id !== dir) problems.push(`id "${tool.id}" must match its folder "${dir}"`);
  if (!ID.test(tool.id ?? '')) problems.push('id must be lowercase letters, digits and dashes');
  for (const key of ['title', 'body', 'art']) {
    if (typeof tool[key] !== 'string' || !tool[key].trim()) problems.push(`${key} is required`);
  }
  if (!STATUSES.has(tool.status)) problems.push(`status must be one of ${[...STATUSES].join(', ')}`);
  const { upstream } = tool;
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(upstream?.repository ?? '')) problems.push('upstream.repository must be a GitHub repository URL');
  if (!COMMIT.test(upstream?.commit ?? '')) problems.push('upstream.commit must be a full commit SHA');
  if (!/^[\w./-]+$/.test(upstream?.path ?? '') || upstream.path.split('/').includes('..')) problems.push('upstream.path must be a folder in the repository');
  if (problems.length) throw new Error(`toolcraft-tools/${dir}/tool.json: ${problems.join('; ')}`);
  return tool;
}

const tools = readdirSync(here, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
  .map((entry) => readTool(entry.name))
  .filter(Boolean)
  .sort((a, b) => a.title.localeCompare(b.title));

const unknown = only.filter((id) => !tools.some((tool) => tool.id === id));
if (unknown.length) throw new Error(`No tool named ${unknown.join(', ')}`);

/** Runs a command; its output goes to `log`, and a failure rejects with the tail of it */
function run(cwd, command, commandArgs, log) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, commandArgs, { cwd, env: { ...process.env, CI: '1' }, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    const collect = (chunk) => {
      output += chunk;
      log?.(chunk);
    };
    child.stdout.on('data', collect);
    child.stderr.on('data', collect);
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve(output);
      else reject(new Error(`${command} ${commandArgs.join(' ')} failed (${code}):\n${output.trim().split('\n').slice(-15).join('\n')}`));
    });
  });
}

/** The upstream repository at `commit`, fetched once into the cache */
const checkouts = new Map();
function checkout({ repository, commit }) {
  const key = `${repository}@${commit}`;
  if (!checkouts.has(key)) {
    checkouts.set(key, (async () => {
      const dir = path.join(cacheRoot, `${repository.split('/').slice(-2).join('-')}-${commit}`);
      if (existsSync(path.join(dir, '.git')) && existsSync(path.join(dir, '.fetched'))) return dir;
      rmSync(dir, { recursive: true, force: true });
      mkdirSync(dir, { recursive: true });
      console.log(`Fetching ${repository} at ${commit.slice(0, 12)}…`);
      await run(dir, 'git', ['init', '-q']);
      await run(dir, 'git', ['fetch', '-q', '--depth', '1', repository, commit]);
      await run(dir, 'git', ['-c', 'advice.detachedHead=false', 'checkout', '-q', 'FETCH_HEAD']);
      writeFileSync(path.join(dir, '.fetched'), `${key}\n`);
      return dir;
    })());
  }
  return checkouts.get(key);
}

async function build(tool) {
  const source = path.join(await checkout(tool.upstream), tool.upstream.path);
  if (!existsSync(path.join(source, 'package.json'))) throw new Error(`${tool.upstream.path} isn't in ${tool.upstream.repository} at ${tool.upstream.commit}`);
  const outDir = path.join(publicRoot, tool.id);

  if (!existsSync(path.join(source, 'node_modules'))) {
    if (existsSync(path.join(source, 'package-lock.json'))) {
      await run(source, 'npm', ['ci', '--no-audit', '--no-fund']);
    } else if (existsSync(path.join(source, 'pnpm-lock.yaml'))) {
      // The examples' lockfiles and pnpm-workspace.yaml need pnpm 10, whatever pnpm is installed
      await run(source, 'npx', ['--yes', PNPM, 'install', '--frozen-lockfile']);
    } else {
      throw new Error('it has no package-lock.json or pnpm-lock.yaml');
    }
  }
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  await run(source, 'npx', ['vite', 'build', '--base', `/toolcraft/${tool.id}/`, '--outDir', outDir, '--emptyOutDir']);
  // The Tools page reads this to know the tool is built (frontend/src/services/toolcraftTools.js)
  writeFileSync(path.join(outDir, BUILD_STAMP), `${JSON.stringify({ id: tool.id, commit: tool.upstream.commit })}\n`);
}

const failures = [];
if (!catalogOnly) {
  const queue = tools.filter((tool) => !only.length || only.includes(tool.id));
  let done = 0;
  const worker = async () => {
    for (let tool = queue.shift(); tool; tool = queue.shift()) {
      const started = Date.now();
      try {
        await build(tool);
        console.log(`✓ ${tool.id} (${Math.round((Date.now() - started) / 1000)}s) [${++done}]`);
      } catch (error) {
        failures.push({ id: tool.id, error });
        console.log(`✗ ${tool.id} [${++done}]`);
      }
    }
  };
  await Promise.all(Array.from({ length: jobs }, worker));
}

/**
 * Every tool runs on the Toolcraft runtime, so every tool carries a credit the
 * design system shows wherever the tool appears, with the exact upstream
 * source it was built from.
 */
const TOOLCRAFT_CREDIT = {
  name: 'Toolcraft',
  by: 'Pixel Point',
  url: 'https://toolcraft.sh',
  license: 'MIT',
  licenseUrl: 'https://github.com/pixel-point/toolcraft/blob/main/LICENSE.md',
};

function creditFor(upstream) {
  return {
    ...TOOLCRAFT_CREDIT,
    license: upstream.license ?? TOOLCRAFT_CREDIT.license,
    sourceUrl: `${upstream.repository}/tree/${upstream.commit}/${upstream.path}`,
    example: upstream.path.split('/').pop(),
  };
}

const catalog = {
  // Generated by toolcraft-tools/build.mjs from each tool's tool.json; don't edit by hand.
  generatedBy: 'toolcraft-tools/build.mjs',
  tools: tools.map(({ id, title, body, art, status, upstream }) => ({
    id,
    title,
    body,
    art,
    status,
    src: `/toolcraft/${id}/`,
    upstream,
    credit: creditFor(upstream),
  })),
};
writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`\nWrote ${path.relative(repoRoot, catalogPath)} (${tools.length} tool${tools.length === 1 ? '' : 's'})`);

if (failures.length) {
  for (const { id, error } of failures) console.error(`\n✗ ${id}: ${error.message}`);
  console.error(`\n${failures.length} tool${failures.length === 1 ? '' : 's'} didn't build.`);
  process.exitCode = 1;
}
