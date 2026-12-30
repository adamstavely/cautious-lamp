<template>
  <span class="stray" :class="`stray-${look}`"><slot /></span>
</template>

<script setup>
/** A hand-built button that ignores the system: wrong on purpose, for the "without" side of an example */
defineProps({
  look: { type: String, default: 'square', validator: (v) => ['square', 'round', 'outline', 'plain'].includes(v) },
});
</script>

<style scoped>
.stray {
  @apply inline-block px-4 py-1.5 text-sm;
}
.stray-square {
  @apply bg-ink-strong text-surface;
}
.stray-round {
  @apply rounded-pill bg-success-bg border border-success-border text-success;
}
.stray-outline {
  @apply border-2 border-warning-border bg-surface font-semibold text-warning;
}
.stray-plain {
  @apply bg-fill-strong font-serif text-ink;
}
</style>
