<template>
  <UiGridPanel>
    <dl class="times">
      <div v-for="time in times" :key="time.label" class="time">
        <dt class="time-label">{{ time.label }}</dt>
        <dd class="time-value">
          <span class="time-track" aria-hidden="true"><span class="time-bar" :class="WIDTHS[time.days]" /></span>
          <span class="md:col-span-2">{{ time.value }}</span>
        </dd>
      </div>
    </dl>
  </UiGridPanel>
</template>

<script setup>
import { UiGridPanel } from '../ui';

/** How long each kind of message waits for a reply, with bars to scale out of five days. Each is { label, value, days }. */
const WIDTHS = { 1: 'w-1/5', 2: 'w-2/5', 3: 'w-3/5', 4: 'w-4/5', 5: 'w-full' };

defineProps({
  times: { type: Array, required: true },
});
</script>

<style scoped>
.times {
  @apply flex flex-col gap-4;
}
.time {
  @apply grid md:grid-cols-6 md:items-center gap-x-4 gap-y-1;
}
.time-label {
  @apply font-semibold text-ink-strong;
}
.time-value {
  @apply md:col-span-5 grid md:grid-cols-5 md:items-center gap-x-5 gap-y-1 text-sm text-ink;
}
.time-track {
  @apply md:col-span-3 block h-6 rounded-control border border-line bg-surface-raised overflow-hidden;
}
.time-bar {
  @apply block h-full bg-chart-1;
}
</style>
