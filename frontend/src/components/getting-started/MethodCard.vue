<template>
  <li class="method">
    <div class="flex items-center gap-3">
      <UiIconTile :name="icon" />
      <h3 class="method-title">{{ title }}</h3>
    </div>
    <p class="method-body">
      {{ body }} <strong>{{ note }}</strong>
    </p>
    <UiCodeBlock :label="label" :code="code" class="mt-auto" />
  </li>
</template>

<script setup>
import { UiCodeBlock, UiIconTile } from '../ui';

/** One way to install: what it is, who it's for, and the command to copy */
defineProps({
  title: { type: String, required: true },
  icon: { type: String, required: true },
  body: { type: String, required: true },
  note: { type: String, required: true },
  label: { type: String, required: true },
  code: { type: String, required: true },
});
</script>

<style scoped>
.method {
  @apply flex flex-col gap-4 min-w-0 rounded-card border border-line bg-surface-raised p-5;
}
.method-title {
  @apply text-md font-semibold text-ink-strong;
}
.method-body {
  @apply text-sm leading-relaxed text-ink-secondary;
}
.method-body strong {
  @apply font-medium text-ink;
}
</style>
