<template>
  <ul class="ui-bullets">
    <li v-for="item in items" :key="item.text ?? item">{{ item.text ?? item }}<UiCite v-if="item.cite" :number="item.cite" /></li>
  </ul>
</template>

<script setup>
import UiCite from './UiCite.vue';

/** A plain bulleted list of short lines: strings, or { text, cite } for a line with a source */
defineProps({
  items: { type: Array, required: true },
});
</script>

<style scoped>
.ui-bullets {
  @apply flex flex-col gap-1.5 pl-5 list-disc text-sm leading-relaxed text-ink-secondary marker:text-ink-muted;
}
</style>
