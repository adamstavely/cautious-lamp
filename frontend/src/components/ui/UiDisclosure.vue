<template>
  <details class="ui-disclosure" :open="open">
    <summary class="ui-disclosure-summary">
      <span class="min-w-0 flex-1">
        <span class="ui-disclosure-title">{{ title }}</span>
        <span v-if="description" class="ui-disclosure-description">{{ description }}</span>
      </span>
      <AppIcon name="chevron-down" class="ui-disclosure-chevron" />
    </summary>
    <div class="ui-disclosure-body"><slot /></div>
  </details>
</template>

<script setup>
import AppIcon from './AppIcon.vue';

/** A row that opens to show more: questions and answers, details under a summary. Stack several in a flush UiPanel. */
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  /** Open to begin with */
  open: { type: Boolean, default: false },
});
</script>

<style scoped>
.ui-disclosure + .ui-disclosure {
  @apply border-t border-line;
}
.ui-disclosure-summary {
  @apply flex items-start gap-4 px-5 py-4 cursor-pointer list-none transition-colors hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 outline-focus;
}
.ui-disclosure-summary::-webkit-details-marker {
  @apply hidden;
}
.ui-disclosure-title {
  @apply block text-md font-semibold text-ink-strong;
}
.ui-disclosure-description {
  @apply block mt-1 text-sm leading-relaxed text-ink-secondary;
}
.ui-disclosure-chevron {
  @apply mt-0.5 text-lg text-ink-muted transition-transform;
}
.ui-disclosure[open] .ui-disclosure-chevron {
  @apply rotate-180;
}
.ui-disclosure-body {
  @apply px-5 pb-5 text-sm leading-relaxed text-ink-secondary;
}
</style>
