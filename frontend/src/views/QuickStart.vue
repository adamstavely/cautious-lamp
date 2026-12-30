<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Quick start"
      lead="Get up and running with the design system in minutes. Follow these steps to start building with our components, tokens, and patterns."
      spot="site/quick-start"
    />

    <PageSection title="Four steps to your first component">
      <ol>
        <UiStep :number="1" title="Install the design system" body="Install the design system package in your project using npm or Yarn.">
          <UiLink to="/getting-started/installation" arrow>Detailed installation guide</UiLink>
          <template #aside>
            <UiTabs v-model="manager" :tabs="managers" label="Package manager">
              <template #npm><UiCodeBlock label="npm" code="npm install @design-system/core" /></template>
              <template #yarn><UiCodeBlock label="Yarn" code="yarn add @design-system/core" /></template>
            </UiTabs>
          </template>
        </UiStep>

        <UiStep :number="2" title="Import components" body="Import the components and styles you need in your application.">
          <template #aside><UiCodeBlock label="Import (JavaScript)" :code="importCode" /></template>
        </UiStep>

        <UiStep :number="3" title="Start building" body="Use components in your application. Here’s a simple example.">
          <UiLink to="/components" arrow>Browse all components</UiLink>
          <template #aside>
            <UiCodeBlock label="Template" :code="buildCode" />
            <UiGridPanel>
              <DemoScreen bare description="What you get: a primary button labelled “Click me”.">
                <div class="flex justify-center"><UiButton variant="primary">Click me</UiButton></div>
              </DemoScreen>
            </UiGridPanel>
          </template>
        </UiStep>

        <UiStep :number="4" title="Use design tokens" body="Use design tokens for colors, spacing, typography, and more in your styles.">
          <UiLink to="/tokens" arrow>Explore design tokens</UiLink>
          <template #aside><UiCodeBlock label="Tokens (JavaScript)" :code="tokenCode" /></template>
        </UiStep>
      </ol>
    </PageSection>

    <PageSection title="Next steps" divided>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <UiCard v-for="item in nextSteps" :key="item.to" :to="item.to" :title="item.title" :spot="item.spot" compact>{{ item.body }}</UiCard>
      </div>
    </PageSection>
  </PageShell>
</template>

<script setup>
import { ref } from 'vue';
import DemoScreen from '../components/getting-started/DemoScreen.vue';
import { PageHeroPanel, PageSection, PageShell, UiButton, UiCard, UiCodeBlock, UiGridPanel, UiLink, UiStep, UiTabs } from '../components/ui';

const manager = ref('npm');
const managers = [
  { value: 'npm', label: 'npm' },
  { value: 'yarn', label: 'Yarn' },
];

const importCode = `import { Button, Card, Input } from '@design-system/core';
import '@design-system/core/dist/styles.css';`;

const buildCode = `<Button variant="primary">
  Click me
</Button>`;

// Numeric token keys need bracket access in JavaScript
const tokenCode = `import { tokens } from '@design-system/core';

const styles = {
  color: tokens.color.primary,
  padding: tokens.spacing[4],
};`;

const nextSteps = [
  { title: 'Design principles', to: '/getting-started/principles', spot: 'principles/design-principles', body: 'Why the system works the way it does.' },
  { title: 'Best practices', to: '/getting-started/best-practices', spot: 'site/best-practices', body: 'Habits that keep products consistent.' },
  { title: 'Component library', to: '/components', spot: 'foundations/components', body: 'Everything you can import.' },
  { title: 'Support', to: '/getting-started/support', spot: 'site/support', body: 'Answers and office hours.' },
];
</script>
