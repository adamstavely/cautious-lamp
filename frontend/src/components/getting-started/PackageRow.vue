<template>
  <li class="package">
    <SpotArt :name="spot" size="md" />
    <div class="package-text">
      <h3 class="package-title">{{ title }}</h3>
      <p class="package-body">{{ body }}</p>
    </div>
    <UiCodeBlock :code="command" :label="`Install the ${title}`" class="package-command" />
  </li>
</template>

<script setup>
import { SpotArt, UiCodeBlock } from '../ui';

/** A package to install: what it does, beside the command to copy */
defineProps({
  title: { type: String, required: true },
  body: { type: String, required: true },
  spot: { type: String, required: true },
  command: { type: String, required: true },
});
</script>

<style scoped>
.package {
  @apply grid grid-cols-aside-content lg:grid-cols-12 items-center gap-x-5 gap-y-4 p-5;
}
.package-text {
  @apply min-w-0 lg:col-span-4;
}
.package-title {
  @apply text-md font-semibold text-ink-strong;
}
.package-body {
  @apply text-sm text-ink-secondary;
}
.package-command {
  @apply col-span-2 lg:col-span-7 min-w-0;
}
</style>
