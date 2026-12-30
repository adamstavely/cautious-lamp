<template>
  <PageSection title="Sources" divided>
    <ol class="page-sources">
      <li v-for="(source, index) in sources" :id="`source-${index + 1}`" :key="source.url" class="page-source">
        <a :href="source.url" target="_blank" rel="noopener noreferrer" class="page-source-title">{{ source.title }}<span class="sr-only"> (opens in a new tab)</span></a>
        <a :href="`#cite-${index + 1}`" class="page-source-back" :aria-label="`Back to where source ${index + 1} is cited`"><AppIcon name="arrow-up" /></a>
        <p class="page-source-meta">{{ source.publisher }} · {{ source.use }} · Checked <time :datetime="source.checked">{{ day(source.checked) }}</time></p>
      </li>
    </ol>
  </PageSection>
</template>

<script setup>
import AppIcon from './AppIcon.vue';
import PageSection from './PageSection.vue';

/** The sources a page rests on, last before its closing links. Each is { title, publisher, url, use, checked }, in the order UiCite numbers them. */
defineProps({
  sources: { type: Array, required: true },
});

const day = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
</script>

<style scoped>
.page-sources {
  @apply flex flex-col gap-4 rounded-tile bg-surface-sunken py-5 pl-11 pr-5 list-decimal marker:font-semibold marker:text-ink-secondary;
}
.page-source {
  @apply pl-1 scroll-mt-24;
}
.page-source-title {
  @apply font-medium text-link underline underline-offset-4 rounded-control focus-visible:outline focus-visible:outline-2 outline-focus;
}
.page-source-back {
  @apply inline-flex items-center justify-center w-6 h-6 ml-1 align-middle text-ink-secondary rounded-control hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 outline-focus;
}
.page-source-meta {
  @apply mt-0.5 text-sm text-ink-secondary;
}
</style>
