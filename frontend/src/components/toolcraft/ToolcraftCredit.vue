<template>
  <!-- Inline, to sit in a sentence: "Creative tools <credit>. Each one …" -->
  <span class="toolcraft-credit">
    built with <UiLink :href="credit.url" external>{{ credit.name }}</UiLink> by {{ credit.by }}
    under the <UiLink :href="credit.licenseUrl" external>{{ credit.license }} license</UiLink><template v-if="credit.sources?.length">,
      from
      <template v-for="(source, index) in credit.sources" :key="source.id">
        <template v-if="index">, </template>
        <UiLink :href="source.url" external>{{ source.label }}</UiLink>
      </template>
    </template>
  </span>
</template>

<script setup>
/**
 * Credits Toolcraft (Pixel Point) for tools built on it, once, in a sentence:
 * toolcraftCredit() from services/toolcraftTools.js, with links to Toolcraft,
 * its license and where the tools' source is.
 */
import { UiLink } from '../ui';

defineProps({
  credit: { type: Object, required: true },
});
</script>

<style scoped>
/* Links read as part of the sentence they sit in */
.toolcraft-credit :deep(.ui-link) {
  font-size: inherit;
}
</style>
