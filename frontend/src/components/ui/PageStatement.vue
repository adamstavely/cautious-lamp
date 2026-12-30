<template>
  <UiGridPanel>
    <h2 class="page-statement-label">{{ label }}</h2>
    <p class="page-statement"><slot /></p>
  </UiGridPanel>
</template>

<script setup>
import UiGridPanel from './UiGridPanel.vue';

/** The one sentence a page rests on (a purpose, a mission), under a small label */
defineProps({
  label: { type: String, required: true },
});
</script>

<style scoped>
.page-statement-label {
  @apply mb-3 text-sm font-medium text-ink-secondary;
}
.page-statement {
  @apply max-w-4xl text-xl font-semibold leading-snug tracking-tight text-ink-strong;
}
</style>
