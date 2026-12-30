<template>
  <li class="device-item" :class="LAYOUTS[columns].item">
    <div class="device" aria-hidden="true">
      <div class="device-bar">
        <strong class="font-semibold text-ink-strong">Reports</strong>
        <AppIcon v-if="columns === 1" name="menu" class="text-base" />
        <span v-else>Shared · Archive</span>
      </div>
      <div class="grid gap-2" :class="LAYOUTS[columns].grid">
        <div v-for="n in columns === 1 ? 3 : 6" :key="n" class="device-card">
          <span class="device-swatch" />
          <DemoLines :widths="['long', 'medium']" />
        </div>
      </div>
    </div>
    <h3 class="device-title">{{ title }}</h3>
    <p class="text-sm text-ink-secondary">{{ body }}</p>
  </li>
</template>

<script setup>
import { AppIcon } from '../ui';
import DemoLines from './DemoLines.vue';

/** The same page of cards on one device, in one, two or three columns */
const LAYOUTS = {
  1: { grid: 'grid-cols-1', item: 'sm:col-span-3 lg:col-span-2' },
  2: { grid: 'grid-cols-2', item: 'sm:col-span-4' },
  3: { grid: 'grid-cols-3', item: 'sm:col-span-5 lg:col-span-6' },
};

defineProps({
  title: { type: String, required: true },
  body: { type: String, required: true },
  columns: { type: Number, required: true, validator: (v) => [1, 2, 3].includes(v) },
});
</script>

<style scoped>
.device-item {
  @apply min-w-0 text-center;
}
.device {
  @apply flex flex-col gap-3 h-72 rounded-card border-2 border-line-control bg-surface-raised p-3 text-left overflow-hidden;
}
.device-bar {
  @apply flex items-center justify-between gap-2 text-xs text-ink-secondary;
}
.device-card {
  @apply flex flex-col gap-3 rounded-tile border border-line p-2.5;
}
.device-swatch {
  @apply block w-6 h-6 rounded-control bg-fill-strong;
}
.device-title {
  @apply mt-4 text-md font-semibold text-ink-strong;
}
</style>
