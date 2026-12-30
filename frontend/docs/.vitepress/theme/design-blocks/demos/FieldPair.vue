<template>
  <DocDemo :label="even ? 'Two fields with the same space above and below each label.' : 'Two fields, each label close to its own field.'">
    <div class="pair" :class="{ even }">
      <p>Name</p><span></span>
      <p>Email</p><span></span>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** Labels and fields grouped by distance; `even` spaces them all the same */
defineProps({ even: { type: Boolean, default: false } });
</script>

<style scoped>
.pair { width: 220px; text-align: left; }
p { font-size: 12px; line-height: 16px; font-weight: 600; color: var(--tc-text-primary); }
span { display: block; height: 28px; margin: 4px 0 20px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-md); background: var(--tc-surface-raised); }
span:last-child { margin-bottom: 0; }
.even span { margin: 12px 0; }
.even span:last-child { margin-bottom: 0; }
</style>
