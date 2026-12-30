<template>
  <DocDemo label="A field reports screen, with a number on each part that has guidance.">
    <div class="screen">
      <div class="bar">
        <strong>Field reports</strong>
        <span class="links"><span class="current">Open</span><span>Shared</span><span>Archive</span></span>
        <DocPin n="1" />
        <UiButton class="end" icon="plus">New report</UiButton>
      </div>
      <div class="body">
        <div>
          <p class="title">Three reports need you <DocPin n="2" /></p>
          <p class="lead">Finish them by Friday, or ask for more time. <DocPin n="3" /></p>
          <div class="cards">
            <div class="card"><p><AppIcon name="triangle-alert" class="warn" /><strong>Site visit 12</strong><DocPin n="4" /></p><span>Two photos missing</span></div>
            <div class="card"><p><strong>Site visit 14</strong></p><span class="md-badge md-badge--success">Ready to send</span></div>
          </div>
          <div class="actions">
            <span class="focused"><UiButton variant="primary" trailing-icon="arrow-right">Continue report</UiButton></span><DocPin n="5" />
            <UiButton icon="clock">Ask for more time</UiButton><DocPin n="6" />
          </div>
        </div>
        <div class="card media">
          <div class="video"><span><AppIcon name="play" /></span></div>
          <p><strong>How to file</strong><DocPin n="7" /></p>
          <span>2 min, captions on</span>
        </div>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.screen { border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); }
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; padding: 14px 20px; border-bottom: 1px solid var(--app-border); }
.links { display: flex; gap: 16px; font-size: 13px; color: var(--tc-text-secondary); }
.current { font-weight: 600; color: var(--tc-accent-text); }
.end { margin-left: auto; }
.body { display: grid; grid-template-columns: minmax(0, 1fr) 190px; gap: 24px; padding: 24px 20px; }
.title { font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.02em; color: var(--tc-text-strong); }
.screen .lead { margin-top: 4px; color: var(--tc-text-secondary); }
.screen .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 18px; }
.screen .card { padding: 14px; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); box-shadow: var(--app-shadow-sm); font-size: 13px; color: var(--tc-text-secondary); }
.screen .card p { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; font-size: 14px; color: var(--tc-text-strong); }
.warn { font-size: 16px; color: var(--tc-status-warning-fg); }
.screen .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 20px; }
.focused { display: inline-flex; border-radius: var(--app-radius-md); outline: 2px solid var(--tc-focus-ring); outline-offset: 2px; }
.screen .media { align-self: start; padding: 0 0 12px; overflow: hidden; }
.screen .media > p, .screen .media > span { margin: 12px 14px 0; }
.screen .media > span { display: block; margin-top: 2px; }
.video { display: grid; place-items: center; height: 96px; background: var(--tc-accent-highlight); }
.video span { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: var(--app-action); color: var(--app-text-on-action); }
.video .app-icon { font-size: 16px; }
@media (max-width: 767px) { .body, .screen .cards { grid-template-columns: 1fr; } .end { margin-left: 0; } }
</style>
