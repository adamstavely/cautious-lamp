<template>
  <div class="grid grid-cols-4 gap-2">
    <div v-for="n in count" :key="n" class="thumb">
      <DemoLines :widths="['medium']" />
      <span class="thumb-button" />
    </div>
  </div>
</template>

<script setup>
import DemoLines from './DemoLines.vue';

/** Many small screens that share one structure */
defineProps({
  count: { type: Number, default: 8 },
});
</script>

<style scoped>
.thumb {
  @apply flex flex-col gap-3 rounded-control border border-line bg-surface-raised p-2.5;
}
.thumb-button {
  @apply block w-5 h-2 rounded-pill bg-action;
}
</style>
