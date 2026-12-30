<template>
  <nav v-if="hero" class="doc-breadcrumbs" aria-label="Breadcrumb">
    <ol>
      <li><a :href="`${theme.appUrl || ''}/`" target="_self">Home</a></li>
      <li v-if="isOverview" aria-current="page">Guidelines</li>
      <template v-else>
        <li><a :href="withBase('/')">Guidelines</a></li>
        <li v-if="section">{{ section }}</li>
        <li aria-current="page">{{ hero.title }}</li>
      </template>
    </ol>
  </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

/** Where the page sits: Home, Guidelines, its group in the sidebar, then its own title. */
const { frontmatter, page, theme } = useData();
const hero = computed(() => frontmatter.value.hero ?? null);
const isOverview = computed(() => page.value.relativePath === 'index.md');
const section = computed(() => {
  const path = `/${page.value.relativePath.replace(/\.md$/, '')}`;
  const group = theme.value.sidebar.find((g) => g.items?.some((i) => i.link === path))?.text;
  return group === 'Guidelines' ? '' : group;
});
</script>

<style scoped>
.doc-breadcrumbs ol {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  line-height: normal;
  color: var(--tc-text-muted);
}
.doc-breadcrumbs li + li::before {
  content: '›' / '';
  margin: 0 4px;
  color: var(--tc-text-muted);
}
.doc-breadcrumbs [aria-current] {
  color: var(--tc-text-primary);
}
.doc-breadcrumbs a:hover {
  color: var(--app-link-hover);
  text-decoration: underline;
}
.doc-breadcrumbs a:focus-visible {
  outline: 2px solid var(--tc-focus-ring);
  outline-offset: 2px;
  border-radius: 2px;
}
</style>
