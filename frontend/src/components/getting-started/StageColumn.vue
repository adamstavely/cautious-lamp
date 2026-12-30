<template>
  <li class="stage">
    <h3 class="stage-title"><AppIcon :name="icon" class="text-lg" />{{ title }}</h3>
    <ul class="stage-items">
      <UiFeature v-for="item in items" :key="item.title" :title="item.title" :body="item.body" :spot="item.spot" heading-tag="h4" card />
    </ul>
  </li>
</template>

<script setup>
import { AppIcon, UiFeature } from '../ui';

/** One stage of a user's path, with what helps there underneath */
defineProps({
  title: { type: String, required: true },
  icon: { type: String, required: true },
  items: { type: Array, required: true },
});
</script>

<style scoped>
.stage {
  @apply flex flex-col gap-3 min-w-0;
}
.stage-title {
  @apply flex items-center gap-2 rounded-tile bg-fill px-4 py-3 text-sm font-semibold text-ink-strong;
}
.stage-items {
  @apply flex flex-col gap-3;
}
</style>
