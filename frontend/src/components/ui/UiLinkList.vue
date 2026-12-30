<template>
  <ul class="ui-link-list">
    <li v-for="link in links" :key="link.to">
      <router-link :to="link.to" class="ui-link-list-link">
        <span class="min-w-0 flex-1">{{ link.title }}</span>
        <AppIcon name="arrow-right" class="text-base text-ink-muted" />
      </router-link>
    </li>
  </ul>
</template>

<script setup>
import AppIcon from './AppIcon.vue';

/** A short bordered list of pages, each { title, to } */
defineProps({
  links: { type: Array, required: true },
});
</script>

<style scoped>
.ui-link-list {
  @apply rounded-tile border border-line bg-surface-raised divide-y divide-line overflow-hidden;
}
.ui-link-list-link {
  @apply flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 outline-focus;
}
</style>
