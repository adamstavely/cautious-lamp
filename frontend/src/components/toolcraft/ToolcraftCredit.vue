<template>
  <!-- Compact: plain text, for inside a card, which is already one link -->
  <p v-if="compact" class="toolcraft-credit toolcraft-credit-compact">Built with {{ credit.name }} by {{ credit.by }}</p>
  <p v-else class="toolcraft-credit">
    Built with <UiLink :href="credit.url" external>{{ credit.name }}</UiLink> by {{ credit.by }},
    under the <UiLink :href="credit.licenseUrl" external>{{ credit.license }} license</UiLink>.
    <template v-if="credit.sources?.length">
      Source code:
      <template v-for="(source, index) in credit.sources" :key="source.id">
        <template v-if="index">, </template>
        <UiLink :href="source.url" external>{{ source.label }}</UiLink>
      </template>.
    </template>
  </p>
</template>

<script setup>
/**
 * Credits Toolcraft (Pixel Point) for tools built on it.
 *  - compact: one tool's credit as one line of plain text, for a card
 *  - full: toolcraftCredit() from services/toolcraftTools.js, with links to
 *    Toolcraft, its license and where the tools' source is
 */
import { UiLink } from '../ui';

defineProps({
  credit: { type: Object, required: true },
  compact: { type: Boolean, default: false },
});
</script>

<style scoped>
.toolcraft-credit {
  @apply text-sm text-ink-secondary leading-relaxed;
}
.toolcraft-credit-compact {
  @apply text-xs;
}
</style>
