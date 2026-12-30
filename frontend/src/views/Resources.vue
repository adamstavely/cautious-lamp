<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Resources"
      lead="Helpful resources, tools and links to help you work effectively with the design system."
      spot="site/resources"
    />

    <PageSection title="Add to your project" description="Three packages, one command each.">
      <UiPanel flush>
        <ul class="divide-y divide-line">
          <PackageRow v-for="item in packages" :key="item.title" v-bind="item" />
        </ul>
        <template #footer>
          <p class="text-sm">
            Packages come from GitHub Packages. Add <UiCode>@adamstavely:registry=https://npm.pkg.github.com</UiCode> to .npmrc first.
          </p>
        </template>
      </UiPanel>
    </PageSection>

    <PageSection v-for="job in jobs" :key="job.title" :title="job.title" :description="job.body" divided>
      <div class="grid sm:grid-cols-3 gap-4">
        <UiCard v-for="item in job.items" :key="item.title" :title="item.title" :spot="item.spot" :to="item.to" :href="item.href" :external="!!item.href" compact>{{ item.body }}</UiCard>
      </div>
    </PageSection>

    <PageSection title="On the way" description="Planned, with no link to share yet." divided>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <UiFeature v-for="item in upcoming" :key="item.title" :title="item.title" :body="item.body" :spot="item.spot" spot-size="sm" card />
      </ul>
    </PageSection>

    <PagePager :previous="{ to: '/getting-started/best-practices', label: 'Best practices' }" :next="{ to: '/getting-started/adopt', label: 'Adopt' }" />
  </PageShell>
</template>

<script setup>
import PackageRow from '../components/getting-started/PackageRow.vue';
import { PageHeroPanel, PagePager, PageSection, PageShell, UiCard, UiCode, UiFeature, UiPanel } from '../components/ui';

const packages = [
  { title: 'CLI tool', spot: 'foundations/component-scaffolding-wizard', command: 'npm install -g @adamstavely/design-system-cli', body: 'Scaffold components, validate code and manage design tokens.' },
  { title: 'SDK package', spot: 'site/installation', command: 'npm install @adamstavely/design-system-sdk', body: 'The JavaScript client for the design system API.' },
  { title: 'ESLint plugin', spot: 'admin/governance', command: 'npm install --save-dev @adamstavely/eslint-plugin-design-system', body: 'Enforce design system rules and best practices in your code.' },
];

const jobs = [
  {
    title: 'I’m designing a screen',
    body: 'Colors, icons and tokens for your design tools.',
    items: [
      { title: 'Design tokens', spot: 'foundations/tokens', to: '/tokens', body: 'Download tokens as JSON, CSS or SCSS for your design tools.' },
      { title: 'Icon library', spot: 'foundations/icon-library', to: '/design-assets/icons', body: 'Browse and download Material Icons and Lucide icons.' },
      { title: 'Color palette', spot: 'foundations/color-palettes', to: '/tokens/color-palettes', body: 'Explore the color system, with accessibility guidelines.' },
    ],
  },
  {
    title: 'I’m building it',
    body: 'Code, examples and an API to work with.',
    items: [
      { title: 'Code examples', spot: 'foundations/components', to: '/components', body: 'Sample implementations for common use cases.' },
      { title: 'SDK and API', spot: 'site/design-system-api', to: '/api', body: 'Use the REST API, or the JavaScript SDK.' },
      { title: 'GitHub repository', spot: 'site/contribute', href: 'https://github.com/adamstavely/cautious-lamp', body: 'Access the source code, file issues and contribute.' },
    ],
  },
];

// Resources whose destination isn't published yet: listed, but not linked
const upcoming = [
  { title: 'Penpot library', spot: 'references/penpot-for-beginners', body: 'Components, patterns and styles for Penpot.' },
  { title: 'VS Code extension', spot: 'foundations/pattern-code-snippet', body: 'Autocomplete, hover info and snippets.' },
  { title: 'Video tutorials', spot: 'guidelines/multimedia-animation', body: 'Component usage, theming and advanced patterns.' },
  { title: 'Design system blog', spot: 'research/research-reports', body: 'Best practices, updates and case studies.' },
  { title: 'Community forum', spot: 'research/hcd-council', body: 'Questions and knowledge shared between users.' },
];
</script>
