<template>
  <figure class="min-w-0">
    <!-- Drawn with the kit's real controls, so it's inert: seen, but not focusable or announced -->
    <div class="demo-screen" :class="{ 'demo-screen-bare': bare }" inert><slot /></div>
    <figcaption class="sr-only">{{ description }}</figcaption>
  </figure>
</template>

<script setup>
/** A small example interface, built from the kit's own controls. `description` says in words what it shows. */
defineProps({
  description: { type: String, required: true },
  /** No frame of its own */
  bare: { type: Boolean, default: false },
});
</script>

<style scoped>
.demo-screen {
  @apply w-full rounded-tile border border-line bg-surface-raised p-5 md:p-6 text-sm text-ink;
}
.demo-screen-bare {
  @apply rounded-none border-0 bg-transparent p-0 md:p-0;
}
</style>
