<template>
  <ol class="notes">
    <li v-for="(note, index) in notes" :key="note.title" class="note">
      <UiNumber size="sm">{{ index + 1 }}</UiNumber>
      <div class="min-w-0">
        <h3 class="note-title">{{ note.title }}</h3>
        <p class="note-body">{{ note.body }}<UiCite v-if="note.cite" :number="note.cite" /></p>
        <p v-if="note.here" class="note-here"><strong>Here:</strong> {{ note.here }}</p>
      </div>
    </li>
  </ol>
</template>

<script setup>
import { UiCite, UiNumber } from '../ui';

/** The notes beside an annotated drawing. Each { title, body, here, cite } matches the marker with its number; `here` says how the drawing does it, `cite` is a source's number. */
defineProps({
  notes: { type: Array, required: true },
});
</script>

<style scoped>
.notes {
  @apply rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.note {
  @apply flex items-start gap-3 px-5 py-4;
}
.note-title {
  @apply text-md font-semibold text-ink-strong;
}
.note-body {
  @apply mt-0.5 text-sm leading-relaxed text-ink-secondary;
}
.note-here {
  @apply mt-2 text-sm leading-relaxed text-ink;
}
.note-here strong {
  @apply font-semibold;
}
</style>
