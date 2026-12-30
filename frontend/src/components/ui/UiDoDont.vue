<template>
  <figure class="ui-rule" :class="`ui-rule-${tone}`">
    <!-- Examples are drawn with real controls, so they're inert: seen, but not focusable or announced -->
    <div class="ui-rule-example" inert><slot name="example" /></div>
    <figcaption class="ui-rule-caption">
      <p class="ui-rule-label">
        <AppIcon :name="tone === 'do' ? 'check' : 'x'" class="text-base" />
        {{ tone === 'do' ? 'Do' : 'Don’t' }}
      </p>
      <p class="text-sm leading-relaxed text-ink-secondary"><slot /></p>
    </figcaption>
  </figure>
</template>

<script setup>
import AppIcon from './AppIcon.vue';

/** One half of a do and don't pair: a drawn example (#example) over the rule in words. The words must stand on their own, since the example is hidden from assistive technology. */
defineProps({
  tone: { type: String, required: true, validator: (v) => ['do', 'dont'].includes(v) },
});
</script>

<style scoped>
.ui-rule {
  @apply flex flex-col min-w-0 rounded-card border border-line bg-surface-raised overflow-hidden;
}
.ui-rule-example {
  @apply flex-1 grid place-items-center min-h-40 p-5 bg-surface-sunken text-ink;
}
.ui-rule-caption {
  @apply border-t-2 border-solid px-5 py-4;
}
.ui-rule-label {
  @apply flex items-center gap-1.5 mb-1 text-sm font-semibold;
}
.ui-rule-do .ui-rule-caption {
  @apply border-success-solid;
}
.ui-rule-do .ui-rule-label {
  @apply text-success;
}
.ui-rule-dont .ui-rule-caption {
  @apply border-danger-solid;
}
.ui-rule-dont .ui-rule-label {
  @apply text-danger;
}
</style>
