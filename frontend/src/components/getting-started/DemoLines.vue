<template>
  <span class="demo-lines">
    <span v-for="(width, index) in widths" :key="index" class="demo-line" :class="WIDTHS[width]" />
  </span>
</template>

<script setup>
/** Grey bars standing in for text in a drawn example */
const WIDTHS = { short: 'w-1/3', medium: 'w-2/3', long: 'w-11/12' };

defineProps({
  /** One bar per entry: short, medium or long */
  widths: { type: Array, default: () => ['long', 'medium'] },
});
</script>

<style scoped>
.demo-lines {
  @apply flex flex-col gap-2 w-full;
}
.demo-line {
  @apply block h-1.5 rounded-pill bg-fill-strong;
}
</style>
