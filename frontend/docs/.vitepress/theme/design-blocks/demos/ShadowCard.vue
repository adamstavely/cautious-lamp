<template>
  <DocDemo :label="borderless ? 'A white card with a shadow and no border. Its edge is hard to see.' : 'A white card with a border and a small shadow.'">
    <div class="card" :class="{ borderless }"><strong>Site visit 14</strong><span>Ready to send</span></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** A card with its border, or `borderless` with only a shadow */
defineProps({ borderless: { type: Boolean, default: false } });
</script>

<style scoped>
.card { width: 190px; padding: 16px; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-sm); text-align: left; }
.borderless { border-color: transparent; box-shadow: var(--app-shadow-md); }
strong { display: block; color: var(--tc-text-strong); }
span { font-size: 13px; color: var(--tc-text-secondary); }
</style>
