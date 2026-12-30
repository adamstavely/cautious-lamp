<template>
  <!-- Inlined, not <img>, so the illustration follows the site's .dark class -->
  <span class="doc-spot" aria-hidden="true" v-html="markup"></span>
</template>

<script setup>
import { ref, watchEffect } from 'vue';

/**
 * One of the app's spot illustrations (frontend/src/assets/illustrations/spot),
 * by "<folder>/<name>", e.g. "foundations/colors". Loaded on demand, so a page
 * only downloads the ones it shows. Decorative: always hidden from assistive
 * technology. The same files the app's SpotArt shows.
 */
const props = defineProps({ name: { type: String, required: true } });

const loaders = import.meta.glob('../../../../src/assets/illustrations/spot/**/*.svg', { query: '?raw', import: 'default' });
const markup = ref('');

watchEffect(async () => {
  const load = loaders[`../../../../src/assets/illustrations/spot/${props.name}.svg`];
  if (!load) {
    if (import.meta.env.DEV) console.warn(`DocSpot: no illustration "${props.name}"`);
    markup.value = '';
    return;
  }
  const name = props.name;
  const svg = await load();
  if (props.name === name) markup.value = svg.replace(/<title>[\s\S]*?<\/title>/, '');
});
</script>

<style scoped>
.doc-spot {
  display: block;
}
.doc-spot :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
