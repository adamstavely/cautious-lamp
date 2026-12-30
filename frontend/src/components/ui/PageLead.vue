<template>
  <p class="page-lead"><slot /></p>
</template>

<script setup>
/** An opening paragraph, held to a comfortable reading width */
</script>

<style scoped>
.page-lead {
  @apply max-w-3xl text-md leading-relaxed text-ink-secondary;
}
</style>
