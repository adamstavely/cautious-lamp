<template>
  <div class="demo-part">
    <slot />
    <UiNumber size="sm" class="demo-part-mark">{{ number }}</UiNumber>
  </div>
</template>

<script setup>
import { UiNumber } from '../ui';

/** Part of an annotated screen, with the number of its note in the right margin */
defineProps({
  number: { type: Number, required: true },
});
</script>

<style scoped>
.demo-part {
  @apply relative pr-10;
}
.demo-part-mark {
  @apply absolute top-0 right-0;
}
</style>
