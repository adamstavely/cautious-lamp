<template>
  <div class="annotated">
    <UiGridPanel>
      <DemoScreen :description="description"><slot /></DemoScreen>
    </UiGridPanel>
    <NumberedNotes :notes="notes" />
  </div>
</template>

<script setup>
import { UiGridPanel } from '../ui';
import DemoScreen from './DemoScreen.vue';
import NumberedNotes from './NumberedNotes.vue';

/** An example screen beside its numbered notes. Mark parts of the screen with DemoPart. */
defineProps({
  /** What the screen shows, in words, for people who can't see it */
  description: { type: String, required: true },
  notes: { type: Array, required: true },
});
</script>

<style scoped>
.annotated {
  @apply grid lg:grid-cols-2 items-start gap-6;
}
</style>
