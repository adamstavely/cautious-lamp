<template>
  <nav v-if="pages.length" class="doc-related" aria-labelledby="doc-related-title">
    <p id="doc-related-title" class="doc-related__title">Related</p>
    <ul>
      <li v-for="page in pages" :key="page.href">
        <a :href="page.href" :target="page.app ? '_self' : undefined">{{ page.title }}</a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useData } from 'vitepress';

/** Related pages in the side nav, in a gray box under "On this page". The list is the page's "::: related aside" block. */
const { frontmatter } = useData();
const pages = computed(() => (Array.isArray(frontmatter.value.related) ? frontmatter.value.related : []));
</script>

<style scoped>
.doc-related {
  margin-top: 24px;
  padding: 16px;
  border-radius: var(--app-radius-xl);
  background: var(--tc-surface-sunken);
  font-size: 14px;
}
.doc-related__title {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  line-height: normal;
  color: var(--tc-text-muted);
}
.doc-related ul {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
}
.doc-related a {
  display: block;
  line-height: normal;
  color: var(--app-link);
}
.doc-related a:hover {
  color: var(--app-link-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.doc-related a:focus-visible {
  outline: 2px solid var(--tc-focus-ring);
  outline-offset: 2px;
  border-radius: 2px;
}
</style>
