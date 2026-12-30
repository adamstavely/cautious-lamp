<template>
  <div class="md-demo" role="img" :aria-label="label">
    <div class="md-demo__inner" inert><slot /></div>
  </div>
</template>

<script setup>
/** A picture made of real components: read as one image with its label, and skipped by the keyboard. */
defineProps({ label: { type: String, required: true } });
</script>
