::: hero
eyebrow: Foundations
title: Colors
description: Color has a job here. Each color does one thing, so people can tell at a glance what is an action, what is a link and what is selected.
spot: foundations/colors
badges: WCAG 2.2 AA
reading-time: auto
:::

## Every color at work

One screen in both themes. Each number is a color doing its one job. Values are light first, then dark.

::: annotated The core colors on a report screen, in light and dark
<ColorScreen scheme="light" />
<ColorScreen scheme="dark" />

1. Action {app-action}: The main button in a section
2. Accent {accent}: What is selected, current or focused
3. Link {app-link}: Text links
4. Text {text-primary}: Headings and body text
5. Secondary text {text-secondary}: Supporting text and labels
6. Page {surface-sunken}: The page behind cards
7. Border {app-border}: Outlines of cards, panels and tables
:::

## Status colors

Never rely on color alone. Each one has a word and an icon.[^color]

::: statuses
- success | Report sent | Something worked, or is healthy
- warning | Access ends Friday | Needs attention soon
- danger | Upload failed | Something failed or was refused
- info | New version available | Neutral notes and tips
:::

## Keep the jobs apart

::: do
<ActionAndSelected />

Navy for the action, accent for what's selected.
:::
::: dont
<ActionAndSelected wrong />

Fill a button with the accent. Next to a blue selected tab, both are harder to read.
:::

## Contrast minimums

All color combinations must meet WCAG 2.2 AA.[^contrast][^nontext]

::: numbers
- 4.5:1 | Normal text | Body text, labels, links and buttons
- 3:1 | Large text | 24px, or about 19px bold
- 3:1 | Control borders, icons and focus outlines | Shapes people need to see
:::

::: note Two colors to watch
The accent on its own pale tint is only 4.1:1, so text there uses the darker `#005DC0`. The outline of a text field is darker than a card's border for the same reason.
:::

## Using them in code

Use the token name, never the hex value. Tokens follow the light and dark themes on their own.

```css
.save {
  background: var(--app-action);
  color: var(--app-text-on-action);
}

.save:hover {
  background: var(--app-action-hover);
}

.tab[aria-selected='true'] {
  color: var(--tc-accent-text);
}
```

## Sources

::: related aside
- [Color contrast](/guidelines/color-contrast) {guidelines/color-contrast}: Text people can read, in both themes.
- [Contrast checker](app:/tools/color-contrast) {foundations/color-palettes}: Test a pair of colors.
- [Design tokens](app:/tokens) {foundations/tokens}: Create and manage tokens.
- [Shadows](/shadows)
- [Accessibility](/accessibility)
:::

[^contrast]: W3C, Understanding WCAG 2.2: 1.4.3 Contrast (Minimum).
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  {accessed 2026-12-29}
[^nontext]: W3C, Understanding WCAG 2.2: 1.4.11 Non-text Contrast.
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
  {accessed 2026-12-29}
[^color]: W3C, Understanding WCAG 2.2: 1.4.1 Use of Color.
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-29}
