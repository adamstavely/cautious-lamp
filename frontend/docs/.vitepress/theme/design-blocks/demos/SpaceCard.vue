<template>
  <DocDemo label="A share dialog with every space shaded and labeled: 20 pixels inside its edges, 24 between groups, 8 between buttons and 4 between a label and its hint.">
    <div class="card">
      <i class="v v20" data-px="20"></i>
      <div class="inner">
        <i class="side"></i>
        <div>
          <p class="title">Share this report</p>
          <i class="v v4" data-px="4"></i>
          <p class="soft">People you add can read and comment.</p>
          <i class="v v24" data-px="24"></i>
          <p class="label">Email</p>
          <i class="v v4" data-px="4"></i>
          <div class="field"><i class="h12"></i>name@agency.example</div>
          <i class="v v4" data-px="4"></i>
          <p class="hint">Separate addresses with a comma.</p>
          <i class="v v24" data-px="24"></i>
          <div class="actions"><UiButton variant="primary" icon="send">Send invite</UiButton><i class="h8" data-px="8"></i><UiButton icon="link">Copy link</UiButton></div>
        </div>
        <i class="side"></i>
      </div>
      <i class="v v20" data-px="20"></i>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
.card { --space: color-mix(in srgb, var(--tc-accent) 18%, transparent); overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-md); }
i { display: block; position: relative; background: var(--space); font-style: normal; }
i[data-px]::after { content: attr(data-px); position: absolute; right: 8px; top: 50%; transform: translateY(-50%); font: 500 11px/1 var(--tc-font-mono); color: var(--tc-accent-text); }
.v4 { height: 4px; }
.v20 { height: 20px; }
.v24 { height: 24px; }
.inner { display: grid; grid-template-columns: 20px minmax(0, 1fr) 20px; }
.title { font-size: 16px; line-height: 24px; font-weight: 600; color: var(--tc-text-strong); }
.soft { line-height: 20px; color: var(--tc-text-secondary); }
.label { font-size: 12px; line-height: 16px; font-weight: 600; }
.hint { font-size: 13px; line-height: 18px; color: var(--tc-text-secondary); }
.field { display: flex; align-items: center; height: 38px; overflow: hidden; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); }
.h12 { width: 12px; height: 100%; }
.actions { display: flex; }
.actions .h8 { width: 8px; }
.actions .h8::after { right: auto; left: 0; }
/* A 4px strip is thinner than its label, which sits past its end */
.v4[data-px]::after { padding: 0 4px; background: var(--tc-surface-raised); }
</style>
