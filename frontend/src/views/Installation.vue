<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Installation"
      lead="Install and configure the design system in your project. Choose the installation method that works best for your stack."
      spot="site/installation"
    />

    <PageSection title="Which way in?" description="Pick one, then copy and run it.">
      <ul class="grid lg:grid-cols-3 gap-4">
        <MethodCard v-for="method in methods" :key="method.title" v-bind="method" />
      </ul>
    </PageSection>

    <PageSection title="Then add your framework" description="Each framework has its own package." divided>
      <UiTable caption="Install command and first step for each framework" bordered>
        <thead>
          <tr>
            <th scope="col">Framework</th>
            <th scope="col">Install</th>
            <th scope="col">Then</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in frameworks" :key="item.value">
            <th scope="row">{{ item.label }}</th>
            <td><UiCode>{{ item.install }}</UiCode></td>
            <td>{{ item.next }}</td>
          </tr>
        </tbody>
      </UiTable>
      <div class="mt-8">
        <UiTabs v-model="framework" :tabs="frameworks" label="Framework">
          <template v-for="item in frameworks" :key="item.value" #[item.value]>
            <div class="flex flex-col gap-4">
              <UiCodeBlock label="Install" :code="item.install" />
              <UiCodeBlock :label="item.setupLabel" :code="item.setup" />
            </div>
          </template>
        </UiTabs>
      </div>
    </PageSection>

    <PageSection title="Configuration" description="After installation, you may need to configure the design system for your project." divided>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <UiFeature v-for="option in options" :key="option.title" :title="option.title" :body="option.body" :icon="option.icon" card />
      </ul>
      <p class="mt-5"><UiLink to="/getting-started/best-practices" arrow>Configuration examples in best practices</UiLink></p>
    </PageSection>

    <PageSection title="Troubleshooting" divided>
      <UiPanel flush>
        <UiDisclosure v-for="(issue, index) in issues" :key="issue.title" :title="issue.title" :open="index === 0">{{ issue.body }}</UiDisclosure>
        <template #footer>
          <span class="text-sm">Problem not here?</span>
          <UiLink to="/getting-started/support" arrow>Contact support</UiLink>
        </template>
      </UiPanel>
    </PageSection>

    <PagePager :previous="{ to: '/getting-started/quick-start', label: 'Quick start' }" :next="{ to: '/getting-started/best-practices', label: 'Best practices' }" />
  </PageShell>
</template>

<script setup>
import { ref } from 'vue';
import MethodCard from '../components/getting-started/MethodCard.vue';
import { PageHeroPanel, PagePager, PageSection, PageShell, UiCode, UiCodeBlock, UiDisclosure, UiFeature, UiLink, UiPanel, UiTable, UiTabs } from '../components/ui';

const cdnCode = `<link rel="stylesheet" href="https://cdn.design-system.com/core/latest/styles.css">
<script src="https://cdn.design-system.com/core/latest/index.js"><\/script>`;

const methods = [
  { title: 'npm', icon: 'terminal', body: 'Installs the latest stable version.', note: 'Recommended for most projects.', label: 'Terminal', code: 'npm install @design-system/core' },
  { title: 'Yarn', icon: 'package', body: 'The same package.', note: 'For projects already on Yarn.', label: 'Terminal', code: 'yarn add @design-system/core' },
  { title: 'CDN', icon: 'globe', body: 'For quick prototypes, with no build step.', note: 'Not recommended for production.', label: 'HTML', code: cdnCode },
];

const framework = ref('vue');
const frameworks = [
  {
    value: 'vue',
    label: 'Vue',
    install: 'npm install @design-system/vue',
    next: 'Call app.use(DesignSystem) in main.js',
    setupLabel: 'main.js',
    setup: `import { createApp } from 'vue';
import DesignSystem from '@design-system/vue';
import App from './App.vue';

const app = createApp(App);
app.use(DesignSystem);
app.mount('#app');`,
  },
  {
    value: 'react',
    label: 'React',
    install: 'npm install @design-system/react',
    next: 'Import components where you use them',
    setupLabel: 'JSX',
    setup: `import { Button } from '@design-system/react';

<Button variant="primary">Click me</Button>`,
  },
  {
    value: 'angular',
    label: 'Angular',
    install: 'npm install @design-system/angular',
    next: 'Add DesignSystemModule to your imports',
    setupLabel: 'app.module.ts',
    setup: `import { NgModule } from '@angular/core';
import { DesignSystemModule } from '@design-system/angular';

@NgModule({ imports: [DesignSystemModule] })
export class AppModule {}`,
  },
];

const options = [
  { title: 'Theme', icon: 'palette', body: 'Colors, typography, spacing' },
  { title: 'Defaults', icon: 'sliders-horizontal', body: 'Component props and variants' },
  { title: 'Language', icon: 'languages', body: 'Internationalization (i18n) settings' },
  { title: 'Accessibility', icon: 'accessibility', body: 'Accessibility preferences' },
  { title: 'Build', icon: 'package', body: 'Build and bundling configuration' },
];

const issues = [
  { title: 'Installation fails', body: "Ensure you're using a compatible Node.js version (v16 or higher). Clear your node_modules and package-lock.json, then reinstall." },
  { title: 'Components not rendering', body: "Verify that you've imported the CSS stylesheet. Check that your build process includes the design system assets." },
  { title: 'Type errors (TypeScript)', body: 'Ensure TypeScript definitions are installed. The design system includes built-in TypeScript support.' },
];
</script>
