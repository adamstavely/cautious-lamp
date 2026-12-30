<template>
  <nav class="page-pager" aria-label="Previous and next page">
    <router-link v-if="previous" :to="previous.to" class="page-pager-link">
      <span class="page-pager-label">Previous</span>
      <span class="page-pager-title"><AppIcon name="arrow-left" class="text-base" />{{ previous.label }}</span>
    </router-link>
    <router-link v-if="next" :to="next.to" class="page-pager-link page-pager-next">
      <span class="page-pager-label">Next</span>
      <span class="page-pager-title">{{ next.label }}<AppIcon name="arrow-right" class="text-base" /></span>
    </router-link>
  </nav>
</template>

<script setup>
import AppIcon from './AppIcon.vue';

/** Links to the pages before and after this one, for a section meant to be read in order. Each is { to, label }. */
defineProps({
  previous: { type: Object, default: null },
  next: { type: Object, default: null },
});
</script>

<style scoped>
.page-pager {
  @apply grid sm:grid-cols-2 gap-4 pt-6 border-t border-line;
}
.page-pager-link {
  @apply flex flex-col gap-1 rounded-card border border-line bg-surface-raised px-5 py-4 transition-colors hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
.page-pager-next {
  @apply sm:col-start-2 items-end text-right;
}
.page-pager-label {
  @apply text-xs text-ink-muted;
}
.page-pager-title {
  @apply inline-flex items-center gap-1.5 font-semibold text-ink-strong;
}
</style>
