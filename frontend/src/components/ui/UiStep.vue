<template>
  <li class="ui-step" :class="{ 'ui-step-split': $slots.aside }">
    <UiNumber>{{ number }}</UiNumber>
    <div class="ui-step-text">
      <h3 class="ui-step-title">{{ title }}</h3>
      <p v-if="body" class="ui-step-body">{{ body }}</p>
      <slot />
    </div>
    <div v-if="$slots.aside" class="ui-step-aside"><slot name="aside" /></div>
  </li>
</template>

<script setup>
import UiNumber from './UiNumber.vue';

/** One step of instructions, joined to the next by a line. Put several in an <ol>; #aside sits beside the text on wide screens (the step's code). */
defineProps({
  number: { type: Number, required: true },
  title: { type: String, required: true },
  body: { type: String, default: '' },
});
</script>

<style scoped>
.ui-step {
  @apply relative grid grid-cols-aside-content gap-x-5 gap-y-4 pb-10 last:pb-0;
}
.ui-step:not(:last-child)::before {
  @apply absolute top-10 bottom-2 left-4 border-l border-line;
  content: '';
}
.ui-step-text {
  @apply min-w-0;
}
.ui-step-title {
  @apply pt-1 text-md font-semibold text-ink-strong;
}
.ui-step-body {
  @apply mt-1 mb-4 max-w-3xl leading-relaxed text-ink-secondary;
}
.ui-step-aside {
  @apply col-start-2 flex flex-col gap-4 min-w-0;
}
.ui-step-split {
  @apply lg:grid-cols-12;
}
.ui-step-split .ui-step-text {
  @apply lg:col-span-4;
}
.ui-step-split .ui-step-aside {
  @apply lg:col-start-6 lg:col-span-7;
}
</style>
