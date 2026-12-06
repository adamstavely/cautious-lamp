# Toolcraft tools

Creative design tools built with [Toolcraft](https://toolcraft.sh) by
[Pixel Point](https://pixelpoint.io), listed in the design system's Tools
section. Each tool opens in a new tab.

The tools are the [Toolcraft examples](https://github.com/pixel-point/toolcraft/tree/2aed6a0490ed26ad9bd4c6c9b7c7b95a216e20d4/examples),
used as shipped. Their source isn't kept in this repository: each folder here
holds only a `tool.json`, which names the example and the upstream commit it
is built from, and gives the title, description and illustration the Tools
page shows.

## Credit

Every tool runs on the Toolcraft runtime, and Toolcraft is MIT-licensed
(Copyright © 2026 Pixel Point); every example ships its own MIT `LICENSE.md`.
The Tools page credits Toolcraft once, in the subtitle of its Toolcraft tools
section, with links to Toolcraft, its license and the upstream source. The credit comes from
`creditFor()` in `build.mjs`, and each catalog entry records the exact upstream
source of its tool.

Some examples' `AGENTS.md` has a License section that names a "Toolcraft
Designer License", while their `LICENSE.md` is MIT. `LICENSE.md` is the license.

## Building

```bash
npm run tools:build
```

This runs `build.mjs`, which for each tool:

- fetches the upstream commit into `toolcraft-tools/.cache/` (git-ignored);
- installs the example's dependencies with its own lockfile (npm or pnpm);
- builds it into `frontend/public/toolcraft/<id>/` (git-ignored).

It builds four tools at a time (`--jobs <n>` to change that), carries on past a
tool that fails, and lists the failures at the end. It then rewrites
`frontend/src/data/toolcraftCatalog.json` (committed) from every `tool.json`.

Building all the tools the first time downloads every example's dependencies,
several GB in `.cache/`. Later builds reuse them. Until a tool is built, its
card on the Tools page says so instead of linking.

`node toolcraft-tools/build.mjs <id> [<id>…]` builds some tools;
`node toolcraft-tools/build.mjs --catalog` only rewrites the catalog.

## Hosting

Serve the built tools from their own origin, and set `VITE_TOOLCRAFT_ORIGIN`
to it when building the frontend, for example `https://tools.example.com`.
The Tools page then opens `https://tools.example.com/toolcraft/<id>/`. On its
own origin a tool can't read the design system's storage, cookies or API key.
Upload `frontend/public/toolcraft/` (or the `toolcraft/` folder of the built
frontend) to that host.

`vite` dev and `vite preview` do this for you: they serve the tools on
`http://localhost:5175` and set `VITE_TOOLCRAFT_ORIGIN` to it unless it's
already set (`frontend/toolcraftHosting.js`).

Whatever serves the tools must:

1. **Serve a tool's folder as its `index.html`**: `/toolcraft/<id>/` →
   `/toolcraft/<id>/index.html`. Each tool's router runs under its folder. A
   single-page-app fallback must not send these URLs to another `index.html`.
2. **Send `Access-Control-Allow-Origin: *` on `/toolcraft/*`**, so the Tools
   page can check that a tool has been built. These are public static files,
   so the header exposes nothing.

Without `VITE_TOOLCRAFT_ORIGIN`, tools open from the frontend's own server,
which then needs rule 1. On that shared origin the tools' code (upstream code
and its dependencies) could read the design system's storage, so prefer a
separate origin.

## Adding a tool

1. Add `toolcraft-tools/<id>/tool.json`: `id` (the folder name), `title`,
   `body`, `art` (a spot illustration in
   `frontend/src/assets/illustrations/spot/`), `status` (`official` or
   `experimental`) and `upstream` (`repository`, `path` of the app in it, the
   full `commit` SHA, and `license`).
2. Run `node toolcraft-tools/build.mjs <id>`.

To move the tools to a newer Toolcraft release, change `upstream.commit` in
their `tool.json` files and build again.
