<template>
  <div class="anatomy">
    <UiNumber size="sm" class="mark mark-page">5</UiNumber>
    <div class="organism">
      <UiNumber size="sm" class="mark mark-organism">3</UiNumber>
      <div class="nav">
        <strong class="font-semibold text-ink-strong">Reports</strong>
        <span>Shared</span>
        <span>Archive</span>
      </div>
      <div class="molecule">
        <UiNumber size="sm" class="mark mark-molecule">2</UiNumber>
        <div class="min-w-0 flex-1"><UiInput label="Search reports" model-value="Quarterly" /></div>
        <div class="relative">
          <UiNumber size="sm" class="mark mark-atom">1</UiNumber>
          <UiButton variant="primary" icon="search">Search</UiButton>
        </div>
      </div>
    </div>
    <div class="template">
      <UiNumber size="sm" class="mark mark-template">4</UiNumber>
      <div class="region p-3">
        <p class="mb-3 text-xs font-semibold">Filters</p>
        <DemoLines :widths="['long', 'medium', 'long']" />
      </div>
      <ul class="region col-span-2 divide-y divide-line">
        <li v-for="result in RESULTS" :key="result" class="px-3 py-2.5">{{ result }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { UiButton, UiInput, UiNumber } from '../ui';
import DemoLines from './DemoLines.vue';

/** A Reports page with its atom (1), molecule (2), organism (3), template (4) and page (5) marked. Goes in an AnnotatedScreen. */
const RESULTS = ['Quarterly access review', 'Quarterly spending', 'Quarterly training record'];
</script>

<style scoped>
.anatomy {
  @apply relative;
}
/* The markers sit on the edge of the part they name */
.mark {
  @apply absolute;
}
.mark-page {
  @apply -top-8 -left-8;
}
.organism {
  @apply relative rounded-tile border border-line-control p-4;
}
.mark-organism {
  @apply -top-3 right-4;
}
.nav {
  @apply flex gap-4 mb-6 text-ink-secondary;
}
.molecule {
  @apply relative flex flex-wrap items-end gap-3 rounded-tile border border-dashed border-line-control p-3 pt-5;
}
.mark-molecule {
  @apply -top-3 left-3;
}
.mark-atom {
  @apply -top-3 -right-2;
}
.template {
  @apply relative grid grid-cols-3 gap-3 mt-6;
}
.mark-template {
  @apply -top-3 left-1/3;
}
.region {
  @apply rounded-tile border border-line;
}
</style>
