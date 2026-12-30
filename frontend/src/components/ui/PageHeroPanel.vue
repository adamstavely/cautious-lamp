<template>
  <section class="hero-panel">
    <div class="min-w-0">
      <p v-if="back || eyebrow" class="hero-panel-eyebrow">
        <router-link v-if="back" :to="back.to" class="hero-panel-back"><AppIcon name="arrow-left" class="text-sm" />{{ back.label }}</router-link>
        <template v-else>{{ eyebrow }}</template>
      </p>
      <h1 class="hero-panel-title">{{ title }}</h1>
      <p v-if="lead" class="hero-panel-lead">{{ lead }}</p>
      <div v-if="$slots.actions" class="hero-panel-actions"><slot name="actions" /></div>
    </div>
    <SpotArt v-if="spot" :name="spot" size="xl" class="hero-panel-spot" />
  </section>
</template>

<script setup>
import { watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { setPageTitle } from '../../utils/pageTitle.js';
import '../../styles/hero-panel.css';
import AppIcon from './AppIcon.vue';
import SpotArt from './SpotArt.vue';

/** The top of a guide: the guidance site's blue panel with the blueprint grid (its DocHero.vue). Same props as PageHero; its colours are in styles/hero-panel.css. */
const props = defineProps({
  title: { type: String, required: true },
  /** The section the page belongs to, or a short tagline */
  eyebrow: { type: String, default: '' },
  /** { to, label }: replaces the eyebrow with a link back */
  back: { type: Object, default: null },
  lead: { type: String, default: '' },
  /** Spot illustration name, e.g. "site/quick-start" */
  spot: { type: String, default: '' },
});

// The page's own name becomes the document title, so tabs and screen readers can tell pages apart
const route = useRoute();
watchEffect(() => setPageTitle(props.title, route?.path));
</script>

<style scoped>
/* Sizes and grid match the guidance site's DocHero.vue: change both together */
.hero-panel {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 24px;
  padding: 32px 36px;
  border-radius: var(--tc-radius-3xl, 20px);
  border: 1px solid var(--app-accent-border);
  background: var(--tc-accent-subtle);
}
/* The blueprint grid, layered on the panel and fading out toward the text */
.hero-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  --cell: var(--app-hero-grid-cell, 1.5rem);
  background-image:
    linear-gradient(to right, var(--app-hero-grid-major) 1px, transparent 1px),
    linear-gradient(to bottom, var(--app-hero-grid-major) 1px, transparent 1px),
    linear-gradient(to right, var(--app-hero-grid-minor) 1px, transparent 1px),
    linear-gradient(to bottom, var(--app-hero-grid-minor) 1px, transparent 1px);
  background-size: calc(var(--cell) * 5) calc(var(--cell) * 5), calc(var(--cell) * 5) calc(var(--cell) * 5), var(--cell) var(--cell), var(--cell) var(--cell);
  mask-image: radial-gradient(ellipse 80% 90% at 70% 40%, black 30%, transparent 85%);
}
.hero-panel-eyebrow {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  /* style-check: allow the approved hero sets its section line in capitals */
  text-transform: uppercase;
  color: var(--tc-accent-text);
}
.hero-panel-title {
  margin: 10px 0 10px;
  padding: 0;
  border: 0;
  font-family: var(--app-font-display, var(--tc-font-sans));
  font-size: clamp(36px, 5vw, 52px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--tc-text-strong);
}
.hero-panel-lead {
  margin: 0;
  max-width: 60ch;
  font-size: 18px;
  line-height: 1.55;
  color: var(--tc-text-secondary);
}
.hero-panel-spot {
  width: 180px;
  height: 180px;
}
.hero-panel-back {
  @apply inline-flex items-center gap-1 rounded-control hover:underline underline-offset-4;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
.hero-panel-actions {
  @apply flex flex-wrap gap-3 mt-6;
}
@media (max-width: 640px) {
  .hero-panel {
    grid-template-columns: 1fr;
    padding: 24px;
  }
  .hero-panel-spot {
    display: none;
  }
}
</style>
