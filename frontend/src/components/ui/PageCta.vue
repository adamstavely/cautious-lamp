<template>
  <section class="page-cta" :aria-labelledby="headingId">
    <UiGridPanel class="page-cta-panel">
      <div class="min-w-0">
        <h2 :id="headingId" class="page-cta-title">{{ title }}</h2>
        <p v-if="body" class="page-cta-body">{{ body }}</p>
      </div>
      <div class="flex flex-wrap gap-3"><slot /></div>
    </UiGridPanel>
  </section>
</template>

<script setup>
import { useId } from 'vue';
import UiGridPanel from './UiGridPanel.vue';

/** The end of a page: what to do next, with one or two buttons */
defineProps({
  title: { type: String, required: true },
  body: { type: String, default: '' },
});

const headingId = useId();
</script>

<style scoped>
.page-cta {
  @apply pb-12;
}
.page-cta-panel {
  @apply flex flex-col gap-5 md:flex-row md:items-center md:justify-between;
}
.page-cta-title {
  @apply text-lg font-semibold tracking-tight text-ink-strong;
}
.page-cta-body {
  @apply mt-1 text-ink-secondary;
}
</style>
