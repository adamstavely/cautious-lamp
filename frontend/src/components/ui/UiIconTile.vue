<template>
  <span class="ui-icon-tile" aria-hidden="true"><AppIcon :name="name" class="ui-icon-tile-icon" /></span>
</template>

<script setup>
import AppIcon from './AppIcon.vue';

/** An icon on a small tile, leading a card, a list item or a heading. Decorative: keep a text label beside it. */
defineProps({
  name: { type: String, required: true },
});
</script>

<style scoped>
.ui-icon-tile {
  @apply flex-none inline-grid place-items-center w-10 h-10 rounded-tile bg-fill text-ink-secondary;
}
.ui-icon-tile-icon {
  @apply text-xl;
}
</style>
