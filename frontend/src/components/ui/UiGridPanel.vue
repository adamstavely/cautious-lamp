<template>
  <component :is="tag" class="ui-grid-panel" :class="{ 'ui-grid-panel-flush': flush }"><slot /></component>
</template>

<script setup>
/** A tinted panel on graph paper, like the page heroes: holds diagrams, examples and statements that should stand apart from the cards around them. */
defineProps({
  tag: { type: String, default: 'div' },
  /** Square, borderless and unpadded sides: for a panel inside a card */
  flush: { type: Boolean, default: false },
});
</script>

<style scoped>
.ui-grid-panel {
  @apply min-w-0 rounded-card border border-accent-highlight bg-accent-subtle p-5 md:p-8;
  background-image:
    linear-gradient(to right, var(--app-hero-grid-minor) 1px, transparent 1px),
    linear-gradient(to bottom, var(--app-hero-grid-minor) 1px, transparent 1px);
  background-size: var(--app-hero-grid-cell) var(--app-hero-grid-cell);
}
.ui-grid-panel-flush {
  @apply rounded-none border-0 p-5 md:p-6;
}
</style>
