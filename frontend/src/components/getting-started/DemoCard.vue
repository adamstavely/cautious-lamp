<template>
  <div class="demo-card"><slot /></div>
</template>

<script setup>
/** A small card inside a drawn example */
</script>

<style scoped>
.demo-card {
  @apply flex flex-col items-start gap-4 min-w-0 rounded-tile border border-line bg-surface-raised p-4;
}
</style>
