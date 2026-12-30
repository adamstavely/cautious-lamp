<template>
  <li class="reason" :class="{ 'reason-wide': wide }">
    <UiGridPanel flush class="reason-example"><slot /></UiGridPanel>
    <div class="p-5">
      <h3 class="reason-title">{{ title }}</h3>
      <p class="reason-body">{{ body }}</p>
    </div>
  </li>
</template>

<script setup>
import { UiGridPanel } from '../ui';

/** A reason shown rather than told: a drawn example (the slot) over its title and a sentence */
defineProps({
  title: { type: String, required: true },
  body: { type: String, required: true },
  /** Two columns wide on large screens */
  wide: { type: Boolean, default: false },
});
</script>

<style scoped>
.reason {
  @apply flex flex-col min-w-0 rounded-card border border-line bg-surface-raised overflow-hidden;
}
.reason-wide {
  @apply lg:col-span-2;
}
.reason-example {
  @apply flex-1 grid items-center justify-items-center min-h-44;
}
.reason-title {
  @apply mb-1 text-md font-semibold text-ink-strong;
}
.reason-body {
  @apply text-sm leading-relaxed text-ink-secondary;
}
</style>
