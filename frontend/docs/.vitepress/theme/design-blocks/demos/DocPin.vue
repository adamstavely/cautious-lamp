<template>
  <span class="md-pin" aria-hidden="true">{{ n }}</span>
</template>

<script setup>
/** A numbered pin on a picture. The same number in the list beside it says what it marks. */
defineProps({ n: { type: [Number, String], required: true } });
</script>
