<template>
  <span class="ui-number" :class="`ui-number-${size}`">
    <AppIcon v-if="icon" :name="icon" class="ui-number-icon" />
    <slot v-else />
  </span>
</template>

<script setup>
import AppIcon from './AppIcon.vue';

/** A disc holding a step number or an icon: steps, stops on a route, and the markers that tie a drawing to its notes. */
defineProps({
  size: { type: String, default: 'md', validator: (v) => ['sm', 'md', 'lg'].includes(v) },
  icon: { type: String, default: '' },
});
</script>

<style scoped>
.ui-number {
  @apply flex-none inline-grid place-items-center rounded-pill bg-action font-semibold leading-none text-ink-on-action;
}
.ui-number-sm {
  @apply w-6 h-6 text-xs;
}
.ui-number-md {
  @apply w-8 h-8 text-sm;
}
.ui-number-lg {
  @apply w-12 h-12 text-base;
}
.ui-number-icon {
  @apply text-xl;
}
</style>
