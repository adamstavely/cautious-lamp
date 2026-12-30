<template>
  <span class="demo-word" :class="{ 'font-code': code }"><slot /></span>
</template>

<script setup>
/** A word or a choice on a small tile, in a drawn example */
defineProps({
  code: { type: Boolean, default: false },
});
</script>

<style scoped>
.demo-word {
  @apply inline-block rounded-control border border-line bg-surface-raised px-3 py-1.5 text-sm font-medium text-ink;
}
</style>
