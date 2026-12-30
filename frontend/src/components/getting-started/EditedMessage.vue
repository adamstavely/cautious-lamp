<template>
  <div>
    <h3 class="version">With the edits marked</h3>
    <div class="message message-edits">
      <p v-for="(line, index) in lines" :key="index">
        <template v-for="(part, partIndex) in line" :key="partIndex">
          <template v-if="part.text">{{ part.text }}</template>
          <template v-else>
            <del><span class="sr-only">Deleted: </span>{{ part.from }}</del>
            {{ ' ' }}
            <ins><span class="sr-only">Added: </span>{{ lead(part.to) }}<span class="message-end">{{ last(part.to) }}<UiNumber size="sm" class="ml-1 align-middle"><span class="sr-only"> (guideline </span>{{ part.note }}<span class="sr-only">)</span></UiNumber></span></ins>
          </template>
        </template>
      </p>
    </div>
    <h3 class="version mt-6">Finished</h3>
    <div class="message"><slot /></div>
  </div>
</template>

<script setup>
import { UiNumber } from '../ui';

/** A message with its edits marked, each with the number of the guideline behind it, over the finished version (the slot). Lines are lists of { text } or { from, to, note }. */
defineProps({
  lines: { type: Array, required: true },
});

// The number stays on the same line as the last word of its edit
const lead = (text) => text.slice(0, text.lastIndexOf(' ') + 1);
const last = (text) => text.slice(text.lastIndexOf(' ') + 1);
</script>

<style scoped>
.version {
  @apply mb-2 text-sm font-medium text-ink-secondary;
}
.message {
  @apply rounded-tile border border-line bg-surface-raised p-5 text-ink;
}
.message-edits {
  @apply flex flex-col gap-4 leading-loose;
}
.message-end {
  @apply whitespace-nowrap;
}
.message-edits del {
  @apply text-ink-muted line-through;
}
.message-edits ins {
  @apply border-b-2 border-success-solid bg-success-bg px-1 font-semibold no-underline text-ink-strong;
}
</style>
