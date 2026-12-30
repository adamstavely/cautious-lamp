<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Best practices"
      lead="Recommended practices for using the design system effectively. Follow these guidelines to ensure consistency, accessibility, and maintainability."
      spot="site/best-practices"
    />

    <PageSection
      title="Use design tokens"
      description="Always use design tokens instead of hardcoded values. This keeps products consistent and makes it easier to update the design system globally."
    >
      <div class="grid md:grid-cols-2 gap-4">
        <UiDoDont tone="do">
          <template #example><UiCodeBlock label="Design tokens" :code="tokensDo" class="w-full" /></template>
          Use a token, so one change updates every product.
        </UiDoDont>
        <UiDoDont tone="dont">
          <template #example><UiCodeBlock label="Hardcoded values" :code="tokensDont" class="w-full" /></template>
          Hardcode values that drift from the system.
        </UiDoDont>
      </div>
    </PageSection>

    <PageSection
      title="Use existing components"
      description="Before building custom components, check whether the design system already provides what you need."
      divided
    >
      <div class="grid md:grid-cols-2 gap-4">
        <UiDoDont tone="do">
          <template #example>
            <div class="flex flex-wrap gap-2">
              <UiButton variant="primary" icon="check">Save changes</UiButton>
              <UiButton>Cancel</UiButton>
            </div>
          </template>
          Customize with props and variants.
        </UiDoDont>
        <UiDoDont tone="dont">
          <template #example><StrayButton look="square">SAVE CHANGES</StrayButton></template>
          Rebuild a control the system already has.
        </UiDoDont>
      </div>
      <UiBullets :items="componentHabits" class="mt-5" />
    </PageSection>

    <PageSection title="Prioritize accessibility" description="All components are built with accessibility in mind, but you must use them correctly." divided>
      <div class="grid md:grid-cols-2 gap-4">
        <UiDoDont tone="do">
          <template #example>
            <div class="w-full max-w-xs"><UiInput label="Work email" model-value="name@agency.example" /></div>
          </template>
          Give every input a label people can always see.<UiCite :number="1" />
        </UiDoDont>
        <UiDoDont tone="dont">
          <template #example>
            <div class="w-full max-w-xs"><UiInput label="Work email" hide-label placeholder="Work email" /></div>
          </template>
          Rely on a placeholder that disappears once someone types.<UiCite :number="2" />
        </UiDoDont>
      </div>
      <UiBullets :items="accessibilityHabits" class="mt-5 sm:columns-2" />
    </PageSection>

    <PageSection title="Maintain consistency" description="Consistency is key to a great user experience." divided>
      <div class="grid md:grid-cols-2 gap-4">
        <UiDoDont tone="do">
          <template #example>
            <div class="grid grid-cols-2 gap-3 w-full">
              <DemoCard v-for="n in 2" :key="n">
                <DemoLines :widths="['medium', 'long']" />
                <UiButton variant="primary" icon="arrow-right">Open</UiButton>
              </DemoCard>
            </div>
          </template>
          Use the same component variants for the same job.
        </UiDoDont>
        <UiDoDont tone="dont">
          <template #example>
            <div class="grid grid-cols-2 gap-3 w-full">
              <DemoCard>
                <DemoLines :widths="['medium', 'long']" />
                <UiButton variant="primary" icon="arrow-right">Open</UiButton>
              </DemoCard>
              <DemoCard class="items-end">
                <DemoLines :widths="['long', 'short']" />
                <span class="underline text-link">View &gt;&gt;</span>
              </DemoCard>
            </div>
          </template>
          Change the action from card to card.
        </UiDoDont>
      </div>
      <UiBullets :items="consistencyHabits" class="mt-5" />
    </PageSection>

    <PageSection title="Three habits to keep" description="Keep products fast, current and working." divided>
      <ul class="grid md:grid-cols-3 gap-4">
        <UiFeature v-for="habit in habits" :key="habit.title" :title="habit.title" :body="habit.body" :icon="habit.icon" card>
          <UiBullets :items="habit.items" />
        </UiFeature>
      </ul>
    </PageSection>

    <PageSources :sources="sources" />

    <PagePager :previous="{ to: '/getting-started/installation', label: 'Installation' }" :next="{ to: '/getting-started/resources', label: 'Resources' }" />
  </PageShell>
</template>

<script setup>
import DemoCard from '../components/getting-started/DemoCard.vue';
import DemoLines from '../components/getting-started/DemoLines.vue';
import StrayButton from '../components/getting-started/StrayButton.vue';
import { PageHeroPanel, PagePager, PageSection, PageShell, PageSources, UiBullets, UiButton, UiCite, UiCodeBlock, UiDoDont, UiFeature, UiInput } from '../components/ui';
import { SOURCES } from '../data/sources.js';

// In the order the page cites them
const sources = [SOURCES.labels, SOURCES.placeholders];

const tokensDont = ['color: #2f5ea8;', 'padding: 16px;', 'font-size: 14px;'].join('\n');
const tokensDo = ['color: tokens.color.text.accent;', 'padding: tokens.spacing.4;', 'font-size: tokens.typography.size.sm;'].join('\n');

const componentHabits = [
    'Browse the component library first',
    'Use component variants and props for customization',
    'Compose existing components to create new patterns',
    'Propose new components if there’s a clear gap',
  ];

const accessibilityHabits = [
    'Always provide labels for form inputs',
    'Use semantic HTML elements',
    'Ensure keyboard navigation works',
    'Maintain proper color contrast ratios',
    'Test with screen readers',
    'Provide alternative text for images',
  ];

const consistencyHabits = [
    'Use consistent spacing and typography',
    'Follow established patterns and layouts',
    'Maintain consistent interaction patterns',
    'Use the same component variants across similar contexts',
    'Document any deviations from standard patterns',
  ];

const habits = [
  {
    title: 'Optimize for performance',
    icon: 'gauge',
    body: 'Keep your applications fast and efficient.',
    items: [
      'Import only the components you need (tree-shaking)',
      'Lazy load components when possible',
      'Optimize images and assets',
      'Monitor bundle size',
      'Use code splitting for large applications',
    ],
  },
  {
    title: 'Stay up to date',
    icon: 'refresh-ccw',
    body: 'Keep your design system version current and plan for updates.',
    items: [
      'Regularly update to the latest stable version',
      'Review changelogs before upgrading',
      'Test updates in a development environment first',
      'Plan migration for breaking changes',
      'Subscribe to release notifications',
    ],
  },
  {
    title: 'Test thoroughly',
    icon: 'flask-conical',
    body: 'Make sure your implementations work correctly.',
    items: [
      'Write unit tests for custom implementations',
      'Test across different browsers and devices',
      'Verify accessibility with automated and manual testing',
      'Test with real users when possible',
      'Use visual regression testing for UI changes',
    ],
  },
];
</script>
