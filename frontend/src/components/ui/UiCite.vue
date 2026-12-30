<template>
  <sup class="ui-cite"><a :id="`cite-${number}`" :href="`#source-${number}`" class="ui-cite-link"><span class="sr-only">Source </span>{{ number }}</a></sup>
</template>

<script setup>
/** The number of a source, straight after the words it supports. It links to that source in the page's PageSources. Cite each source once. */
defineProps({
  number: { type: Number, required: true },
});
</script>

<style scoped>
.ui-cite {
  @apply text-xs font-semibold leading-none;
}
.ui-cite-link {
  @apply px-0.5 text-link hover:underline underline-offset-2 rounded-control;
  @apply focus-visible:outline focus-visible:outline-2 outline-focus;
}
</style>
