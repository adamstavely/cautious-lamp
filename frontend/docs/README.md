# Design System Guidelines Documentation

This directory contains the VitePress documentation for the Design System Guidelines.

## Development

To run the documentation in development mode:

```bash
npm run docs:dev
```

This will start the VitePress dev server on `http://localhost:5175/guidelines/`

## Building

To build the documentation for production:

```bash
npm run docs:build
```

The built files will be output to `docs/.vitepress/dist/`

## Preview

To preview the built documentation:

```bash
npm run docs:preview
```

## Structure

- `index.md` - Guidelines overview
- `colors.md` - Color guidelines
- `typography.md`, `spacing.md`, `shadows.md`, `accessibility.md` - The other foundations
- `voice-and-tone.md`, `tui-guidance.md` - Content and terminal guidelines
- `components/` - Component documentation
- `patterns/` - Design patterns
- `.vitepress/config.js` - VitePress configuration
- `.vitepress/design-blocks/` - The Markdown blocks (`::: hero`, `::: do`…)
- `.vitepress/theme/design-blocks/` - How the blocks look and behave, and the pictures (`demos/`)

## Adding Content

Add or edit markdown files in this directory, then add each new page to `sidebar` (and `nav` if it belongs there) in `.vitepress/config.js`: VitePress doesn't list pages on its own. Routing and local search pick new pages up automatically.

## Guideline page blocks

Pages are Markdown. No page needs HTML, a class or a style. Start each one with `::: hero`, and end it with `::: related aside`. Blocks for whole pages, guidance, tokens and code (`::: do`, `::: checklist`, ```` ```tokens ````…) are listed at the top of `design-blocks/plugin.js`. These are the ones for guideline pages, from `design-blocks/guide-blocks.js`:

| Block | What it makes |
| --- | --- |
| `::: related aside` | Related pages in the side nav, under "On this page". Screens under 1280px have no side nav, so they get cards at the end. Without `aside`: a row of cards |
| `::: annotated` | A picture or a `terminal`, then `1. Title: text` for each numbered pin. `1. Title {token}: text` adds the token's light and dark values. `- 8px: text` shows a bar that wide. `::: annotated side` puts the list beside the picture |
| `::: tabs` | `### Title {icon}` sections as tabs. A numbered list becomes numbered rows |
| `::: tone-picker` | `### Moment {icon}` sections: a line of text, `> example`, `- Tone: 0 to 100`, `- Where it appears: a, b` |
| `::: cards 3` | `### Title {icon}` sections as cards, in 2, 3 or 4 columns. `::: cards art` gives the icon a picture area |
| `::: fold` | `### Title` sections that open and close |
| `::: stat 1 in 4 \| caption` | One large figure beside its text |
| `::: numbers` | `- 4.5:1 \| Title \| text` |
| `::: statuses` | `- success \| Example \| Use it for`: also `warning`, `danger`, `info` |
| `::: key-cards` | `Ctrl+C \| Interrupt \| text`. Spaces separate alternative keys |
| `::: page-list` | `- [Title](/page)` as an index in columns |
| ```` ```terminal Title ```` | Terminal output. `{ok\|…}`, `{err\|…}`, `{warn\|…}`, `{dim\|…}` and `{path\|…}` color it, `{sel\|…}` is the selected row, `{#1}` is a pin |
| ```` ```typeface ````, ```` ```type-scale ````, ```` ```type-weights ```` | Type at its real size |
| ```` ```shadow-levels ````, ```` ```layers ```` | Shadows in both themes, and what sits in front of what |
| ```` ```space-scale ````, ```` ```corners ```` | Spacing steps and corner sizes |

In `::: related`, an item is a path (`- /colors`: title, text and picture come from that page) or `[Title](/path) {spot/name}: text`.

**The page frame.** Breadcrumbs, "On this page", Related, "Keep going" and "Was this page helpful?" come with the hero: any page with `::: hero` gets them. Sizes are in `theme/design-blocks/page-frame.css` and follow the `ExContrast`, `ExEmpty` and `ExTabs` layouts in the design-site-elevation repo. Yes and No send an `md-feedback` event for analytics to pick up; nothing stores the answers yet.

**Links to the app.** Write `app:/tokens` for a page of the app outside this site. It uses this site's address when built and `http://localhost:5174` in development. Set `DOCS_APP_URL` if the app is somewhere else.

**Pictures.** A `.vue` file in `.vitepress/theme/design-blocks/demos/` can be used in a page by its name: `<SpaceCard />`. Wrap it in `DocDemo` with a `label` that says what it shows. It's read as one image, and the keyboard skips it. Use tokens only.

**Sources.** Cite with `[^id]`, and define `[^id]: Publisher, Title. URL {accessed YYYY-MM-DD}` at the end of the file. Put `## Sources` where the list should go.

## Integration

This site is standalone: the main app doesn't embed it, and `MarkdownViewer` doesn't render the blocks. The app's Guidelines pages render their own copies of these topics from `public/docs` with `MarkdownViewer`. The illustrations under `/svgs/` are shared: the site resolves them from the app's `public/svgs` (see the alias in `.vitepress/config.js`).

CI runs `npm run docs:build`, which fails on dead links and missing images.
