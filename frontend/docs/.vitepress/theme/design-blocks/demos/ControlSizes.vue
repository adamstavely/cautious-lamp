<template>
  <DocDemo label="Five controls at their real heights: a button is 32 pixels, a text field 38, a tab 28, an icon button in a table row 26 and a status pill 22.">
    <ul class="sizes">
      <li><span class="stage"><UiButton variant="primary" icon="save">Save</UiButton><i class="h32"></i></span><strong>32px</strong><span>Button</span></li>
      <li><span class="stage"><span class="field">Field name</span><i class="h38"></i></span><strong>38px</strong><span>Text field, select</span></li>
      <li><span class="stage"><span class="seg">Week</span><i class="h28"></i></span><strong>28px</strong><span>Segmented control item, tab</span></li>
      <li><span class="stage"><UiButton icon-only size="sm" icon="pencil" label="Edit" /><i class="h26"></i></span><strong>26px</strong><span>Icon button in a dense table row</span></li>
      <li><span class="stage"><span class="pill">Ready</span><i class="h22"></i></span><strong>22px</strong><span>Status pill</span></li>
    </ul>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
.sizes { display: grid; grid-template-columns: repeat(auto-fit, minmax(128px, 1fr)); gap: 20px 12px; list-style: none; margin: 0; padding: 0; text-align: center; font-size: 13px; color: var(--tc-text-secondary); }
.sizes li { display: flex; flex-direction: column; align-items: center; margin: 0; }
.stage { display: flex; align-items: center; gap: 8px; height: 44px; margin-bottom: 10px; }
strong { font-size: 16px; color: var(--tc-text-strong); }
i { width: 7px; border: 1.5px solid var(--tc-accent); border-left: 0; }
.h32 { height: 32px; }
.h38 { height: 38px; }
.h28 { height: 28px; }
.h26 { height: 26px; }
.h22 { height: 22px; }
.field { display: flex; align-items: center; height: 38px; padding: 0 12px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); background: var(--tc-surface-raised); }
.seg { display: flex; align-items: center; height: 28px; padding: 0 12px; border-radius: var(--app-radius-md); background: var(--tc-surface-raised); box-shadow: inset 0 0 0 1px var(--tc-border-control); font-weight: 500; color: var(--tc-accent-text); }
.pill { display: flex; align-items: center; height: 22px; padding: 0 10px; border: 1px solid var(--tc-status-success-border); border-radius: var(--tc-radius-full); background: var(--tc-status-success-bg); font-size: 11px; font-weight: 600; color: var(--tc-status-success-fg); }
</style>
