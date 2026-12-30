<template>
  <ol class="phases">
    <li v-for="(phase, index) in phases" :key="phase.title" class="phase">
      <div class="phase-step" :class="`phase-step-${index + 1}`">
        <p class="text-sm">Phase {{ index + 1 }}</p>
        <h3 class="phase-title">{{ phase.title }}</h3>
      </div>
      <div class="phase-detail">
        <p class="text-sm leading-relaxed text-ink-secondary">{{ phase.body }}</p>
        <h4 class="phase-label">To do</h4>
        <UiBullets :items="phase.steps" />
      </div>
    </li>
  </ol>
</template>

<script setup>
import { UiBullets } from '../ui';

/** Four phases that climb from left to right on wide screens, and stack on narrow ones. Each is { title, body, steps }. */
defineProps({
  phases: { type: Array, required: true, validator: (v) => v.length === 4 },
});
</script>

<style scoped>
.phases {
  @apply grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-3;
}
.phase {
  @apply flex flex-col gap-3 min-w-0;
}
.phase-step {
  @apply flex flex-col justify-end rounded-tile p-4 text-ink-strong;
}
/* The blue ramp gets stronger as the steps get taller */
.phase-step-1 {
  @apply lg:mt-28 lg:h-20;
  background: var(--app-seq-blue-1);
}
.phase-step-2 {
  @apply lg:mt-20 lg:h-28;
  background: var(--app-seq-blue-2);
}
.phase-step-3 {
  @apply lg:mt-12 lg:h-36;
  background: var(--app-seq-blue-3);
}
.phase-step-4 {
  @apply lg:h-48 bg-action text-ink-on-action;
}
.phase-title {
  @apply text-md font-semibold;
}
.phase-detail {
  @apply flex-1 rounded-card border border-line bg-surface-raised p-5;
}
.phase-label {
  @apply mt-4 mb-2 text-sm font-semibold text-ink-strong;
}
</style>
