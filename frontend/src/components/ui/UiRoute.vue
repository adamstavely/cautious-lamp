<template>
  <UiGridPanel>
    <ol class="ui-route" :class="`ui-route-${stops.length}`">
      <li v-for="(stop, index) in stops" :key="stop.title" class="ui-route-stop">
        <UiNumber size="lg" :icon="stop.icon" class="ui-route-marker" />
        <p v-if="counter" class="ui-route-count">{{ counter }} {{ index + 1 }}</p>
        <h3 class="ui-route-title">{{ stop.title }}</h3>
        <p class="ui-route-body">{{ stop.body }}</p>
        <slot :stop="stop" />
      </li>
    </ol>
  </UiGridPanel>
</template>

<script setup>
import UiGridPanel from './UiGridPanel.vue';
import UiNumber from './UiNumber.vue';

/** Four or five stops along a dotted line: a process or a reading order at a glance. Each stop is { title, body, icon }; the slot adds to one. */
defineProps({
  stops: { type: Array, required: true, validator: (v) => v.length === 4 || v.length === 5 },
  /** What to call each one above its title: "Stop" gives "Stop 1" */
  counter: { type: String, default: '' },
});
</script>

<style scoped>
.ui-route {
  @apply grid sm:grid-cols-2 gap-x-5 gap-y-8;
}
.ui-route-4 {
  @apply lg:grid-cols-4;
}
.ui-route-5 {
  @apply lg:grid-cols-5;
}
.ui-route-stop {
  @apply relative flex flex-col min-w-0;
}
.ui-route-marker {
  @apply relative mb-4;
}
/* The line to the next stop, once they sit side by side */
.ui-route-stop:not(:last-child)::after {
  @apply hidden lg:block absolute top-6 left-14 -right-3 border-t-2 border-dotted border-line-control;
  content: '';
}
.ui-route-count {
  @apply text-xs text-ink-secondary;
}
.ui-route-title {
  @apply text-md font-semibold text-ink-strong;
}
.ui-route-body {
  @apply mt-0.5 text-sm text-ink-secondary;
}
</style>
