<template>
  <li class="spread">
    <UiGridPanel class="spread-art" :class="{ 'lg:order-last': flip }"><SpotArt :name="spot" size="xl" /></UiGridPanel>
    <div class="min-w-0">
      <p class="spread-count">{{ count }}</p>
      <h3 class="spread-title">{{ title }}</h3>
      <ul class="spread-points">
        <li v-for="point in points" :key="point">{{ point }}</li>
      </ul>
    </div>
  </li>
</template>

<script setup>
import { SpotArt, UiGridPanel } from '../ui';

/** A principle beside its illustration */
defineProps({
  title: { type: String, required: true },
  spot: { type: String, required: true },
  points: { type: Array, required: true },
  /** Its place in the set, e.g. "1 of 5" */
  count: { type: String, required: true },
  /** Illustration on the right (wide screens) */
  flip: { type: Boolean, default: false },
});
</script>

<style scoped>
.spread {
  @apply grid lg:grid-cols-2 items-center gap-6 lg:gap-12;
}
.spread-art {
  @apply grid place-items-center;
}
.spread-count {
  @apply text-sm text-ink-secondary;
}
.spread-title {
  @apply mt-1 mb-4 text-xl font-semibold tracking-tight text-ink-strong;
}
.spread-points {
  @apply flex flex-col gap-3 pl-5 list-disc leading-relaxed text-ink-secondary marker:text-ink-muted;
}
</style>
