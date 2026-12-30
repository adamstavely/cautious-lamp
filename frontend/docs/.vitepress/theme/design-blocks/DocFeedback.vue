<template>
  <div v-if="frontmatter.hero" ref="root" class="doc-feedback">
    <div class="doc-feedback__ask" role="group" aria-labelledby="doc-feedback-label">
      <span id="doc-feedback-label">Was this page helpful?</span>
      <template v-if="!answered">
        <button type="button" @click="vote(true)">Yes</button>
        <button type="button" @click="vote(false)">No</button>
      </template>
      <span ref="thanks" role="status" tabindex="-1">{{ answered ? 'Thanks for telling us.' : '' }}</span>
    </div>
    <a :href="editUrl">Suggest an edit to this page</a>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import { useData } from 'vitepress';

/**
 * The end of a page: was it helpful, and a link to edit its Markdown file.
 * An answer is sent as an "md-feedback" event, like the ones in ::: faq, for
 * the site's analytics to pick up. Nothing here stores it.
 */
const { frontmatter, page, theme } = useData();
const root = ref(null);
const thanks = ref(null);
const answered = ref(false);
const editUrl = computed(() => `${theme.value.editUrl}${page.value.filePath}`);

watch(() => page.value.relativePath, () => { answered.value = false; });

async function vote(helpful) {
  root.value.dispatchEvent(new CustomEvent('md-feedback', { bubbles: true, detail: { page: page.value.relativePath, helpful } }));
  answered.value = true;
  await nextTick();
  thanks.value?.focus(); // the button that had focus is gone
}
</script>

<style scoped>
.doc-feedback {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--app-border);
  font-size: 14px;
  line-height: normal;
  color: var(--tc-text-secondary);
}
.doc-feedback__ask {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 32px;
}
.doc-feedback button {
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--app-border);
  border-radius: var(--app-radius-md);
  background: var(--tc-surface-raised);
  box-shadow: var(--app-shadow-sm);
  font: 500 14px/20px var(--tc-font-sans);
  color: var(--tc-text-primary);
  cursor: pointer;
}
.doc-feedback button:hover {
  border-color: var(--tc-border-strong);
}
.doc-feedback a {
  color: var(--app-link);
}
.doc-feedback a:hover {
  color: var(--app-link-hover);
  text-decoration: underline;
}
.doc-feedback :is(a, button):focus-visible {
  outline: 2px solid var(--tc-focus-ring);
  outline-offset: 2px;
}
.doc-feedback [role='status']:focus {
  outline: none;
}
</style>
