<template>
  <DocDemo :label="wrong ? 'A selected tab in blue beside a button filled with the same blue.' : 'A selected tab in blue beside a navy button.'">
    <div class="row">
      <UiSegmented model-value="Week" :options="['Week', 'Month']" aria-label="Period" />
      <span :class="{ wrong }"><UiButton variant="primary" icon="save">Save report</UiButton></span>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import UiSegmented from '../../../../../src/components/ui/UiSegmented.vue';
import DocDemo from './DocDemo.vue';

/** The main action next to a selected option; `wrong` fills the button with the accent */
defineProps({ wrong: { type: Boolean, default: false } });
</script>

<style scoped>
.row { display: grid; justify-items: center; gap: 14px; }
.wrong { --app-action: var(--tc-accent); --app-text-on-action: var(--app-text-on-accent); }
</style>
