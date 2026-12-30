<template>
  <li class="theme-row">
    <UiGridPanel class="theme-head">
      <SpotArt :name="spot" size="md" />
      <div class="min-w-0">
        <h3 class="theme-group">{{ title }}</h3>
        <p class="theme-principle"><span class="sr-only">From the principle: </span>{{ principle }}</p>
      </div>
    </UiGridPanel>
    <UiPanel v-for="(theme, index) in themes" :key="theme.title" flush class="lg:col-span-3">
      <UiDisclosure :title="theme.title" :description="theme.body" :open="open && index === 0">
        <h4 class="theme-label">Practices</h4>
        <UiBullets :items="theme.practices" />
      </UiDisclosure>
    </UiPanel>
  </li>
</template>

<script setup>
import { SpotArt, UiBullets, UiDisclosure, UiGridPanel, UiPanel } from '../ui';

/** A principle and its two themes, side by side on wide screens. Opening one theme leaves the other at its own height. */
defineProps({
  title: { type: String, required: true },
  principle: { type: String, required: true },
  spot: { type: String, required: true },
  themes: { type: Array, required: true },
  /** Start with the first theme open */
  open: { type: Boolean, default: false },
});
</script>

<style scoped>
.theme-row {
  @apply grid lg:grid-cols-8 items-start gap-4;
}
.theme-head {
  @apply lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-3 md:p-5;
}
.theme-group {
  @apply text-md font-semibold text-ink-strong;
}
.theme-principle {
  @apply text-sm text-ink-secondary;
}
.theme-label {
  @apply mb-2 text-sm font-medium text-ink-muted;
}
</style>
