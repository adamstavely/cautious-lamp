<template>
  <component :is="tag" class="ui-feature" :class="{ 'ui-feature-card': card, 'ui-feature-row': row, 'ui-feature-center': center }">
    <SpotArt v-if="spot" :name="spot" :size="spotSize" />
    <UiIconTile v-else-if="icon" :name="icon" />
    <div class="min-w-0">
      <component :is="headingTag" class="ui-feature-title">{{ title }}</component>
      <p v-if="body" class="ui-feature-body">{{ body }}<UiCite v-if="cite" :number="cite" /></p>
      <div v-if="$slots.default" class="ui-feature-more"><slot /></div>
    </div>
  </component>
</template>

<script setup>
import SpotArt from './SpotArt.vue';
import UiCite from './UiCite.vue';
import UiIconTile from './UiIconTile.vue';

/** One point in a set: an illustration or icon, a title and a sentence or two. Not a link (use UiCard for that). */
defineProps({
  title: { type: String, required: true },
  body: { type: String, default: '' },
  /** Number of the source behind the body, if it has one */
  cite: { type: Number, default: 0 },
  /** Lucide icon name, or `spot` for an illustration */
  icon: { type: String, default: '' },
  spot: { type: String, default: '' },
  spotSize: { type: String, default: 'md' },
  /** On a card of its own */
  card: { type: Boolean, default: false },
  /** The picture beside the text instead of above it */
  row: { type: Boolean, default: false },
  /** Centered on each other when the picture is beside the text */
  center: { type: Boolean, default: false },
  headingTag: { type: String, default: 'h3' },
  tag: { type: String, default: 'li' },
});
</script>

<style scoped>
.ui-feature {
  @apply flex flex-col items-start gap-3 min-w-0;
}
.ui-feature-row {
  @apply sm:flex-row sm:gap-4;
}
.ui-feature-center {
  @apply sm:items-center sm:gap-6;
}
.ui-feature-card {
  @apply rounded-card border border-line bg-surface-raised p-5;
}
.ui-feature-title {
  @apply text-md font-semibold text-ink-strong;
}
.ui-feature-body {
  @apply mt-1 text-sm leading-relaxed text-ink-secondary;
}
.ui-feature-more {
  @apply mt-3 text-sm leading-relaxed text-ink-secondary;
}
</style>
