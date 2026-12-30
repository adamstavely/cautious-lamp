::: hero
eyebrow: Foundations
title: Shadows
description: A border does most of the work of separating things. A shadow says how far something floats above the page.
spot: foundations/shadows
reading-time: auto
:::

## Three levels

The bigger the shadow, the closer it is to the person.

```shadow-levels
Small | app-shadow-sm | Cards, panels, secondary buttons
Medium | app-shadow-md | A card under the pointer
Large | app-shadow-lg | Menus, dialogs, drawers, toasts
```

Values are for the light theme. The tokens make shadows stronger in dark mode.

## Do and don't

::: do
<ShadowCard />

Keep the border. The shadow adds depth to an edge people can already see.
:::
::: dont
<ShadowCard borderless />

Let a shadow stand in for the border. The edge fades away on many screens.
:::

## Guidelines

::: cards 3
### Keep the border
A shadow never replaces it.

### Raise only what's clickable
Only raise something on hover if clicking it does something.

### Let the tokens handle dark mode
Shadows are stronger in dark mode, because soft ones disappear.
:::

## Layers

Things that overlap use a named layer, from back to front. Don't make up a `z-index` number.

```layers
Header
Dropdown
Drawer
Dialog
Popover
Toast
Tooltip
```

## Example

```css
.card {
  border: 1px solid var(--app-border);
  box-shadow: var(--app-shadow-sm);
}

.menu {
  box-shadow: var(--app-shadow-lg);
}
```

::: related aside
- [Colors](/colors)
- [Spacing](/spacing)
- [Cards](/components/cards) {foundations/components}: Group related content and actions.
- [Design tokens](app:/tokens) {foundations/tokens}: Create and manage tokens.
:::
