<template>
  <DocDemo :label="`A report screen in the ${scheme} theme, with a number on each color.`" class="color-screen" :data-scheme="scheme">
    <div class="page">
      <p class="name">{{ scheme === 'light' ? 'Light' : 'Dark' }} <DocPin n="6" /></p>
      <div class="card">
        <DocPin n="7" class="edge" />
        <div class="tabs"><span class="on">Open</span><span>Archive</span><DocPin n="2" /></div>
        <p class="title">Quarterly report <DocPin n="4" /></p>
        <p class="soft">Due Friday. Two sections left. <DocPin n="5" /></p>
        <p><span class="link">Read the filing guide</span> <DocPin n="3" /></p>
        <p class="saved"><AppIcon name="circle-check" /> Draft saved</p>
        <p class="act"><UiButton variant="primary" trailing-icon="arrow-right">Finish report</UiButton> <DocPin n="1" /></p>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';

defineProps({ scheme: { type: String, default: 'light', validator: (v) => ['light', 'dark'].includes(v) } });
</script>

<style scoped>
.color-screen { min-width: 0; }
.color-screen[data-scheme='light'] { color-scheme: light; }
.color-screen[data-scheme='dark'] { color-scheme: dark; }
.page { padding: 16px 24px 24px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-sunken); color: var(--tc-text-primary); }
.page .name { margin-bottom: 12px; font-size: 13px; font-weight: 500; color: var(--tc-text-secondary); }
.card { position: relative; padding: 20px; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); }
.page .card > p { margin-top: 10px; }
.edge { position: absolute; right: -11px; top: 64px; }
.tabs { display: flex; gap: 18px; border-bottom: 1px solid var(--app-border); font-size: 13px; color: var(--tc-text-secondary); }
.tabs > span:not(.md-pin) { padding-bottom: 10px; }
.on { margin-bottom: -1px; border-bottom: 2px solid var(--tc-accent); font-weight: 600; color: var(--tc-accent-text); }
.title { font-size: 20px; line-height: 28px; font-weight: 600; letter-spacing: -0.015em; color: var(--tc-text-strong); }
.soft { color: var(--tc-text-secondary); }
.link { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.saved { display: flex; align-items: center; gap: 8px; padding: 9px 12px; border-radius: var(--app-radius-field); background: var(--tc-status-success-bg); color: var(--tc-status-success-fg); font-size: 13px; font-weight: 500; }
.saved .app-icon { font-size: 16px; }
</style>
