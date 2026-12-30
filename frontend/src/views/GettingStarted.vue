<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="New to the design system"
      title="Getting started"
      lead="Welcome to the design system. Learn the fundamentals, explore key concepts, and start building with confidence."
      spot="site/getting-started"
    >
      <template #actions>
        <UiButton variant="primary" to="/getting-started/quick-start" trailing-icon="arrow-right">Quick start</UiButton>
        <UiButton to="/getting-started/installation" icon="download">Installation</UiButton>
      </template>
    </PageHeroPanel>

    <PageSection title="Your route in" description="Four stops, in order. Join wherever suits you.">
      <UiRoute v-slot="{ stop }" :stops="stops" counter="Stop">
        <UiLinkList :links="stop.links" class="mt-3" />
      </UiRoute>
    </PageSection>

    <PageSection title="If you only read three" description="The guides most people read first." divided>
      <div class="grid sm:grid-cols-3 gap-4">
        <UiCard v-for="item in featured" :key="item.to" :to="item.to" :title="item.title" :spot="item.art" compact>{{ item.body }}</UiCard>
      </div>
    </PageSection>
  </PageShell>
</template>

<script setup>
import { PageHeroPanel, PageSection, PageShell, UiButton, UiCard, UiLinkList, UiRoute } from '../components/ui';
import { FOUNDATIONS } from '../data/foundations.js';

const stops = [
  {
    title: 'Understand',
    icon: 'flag',
    body: 'Know what the system is for.',
    links: [
      { title: 'Why a design system?', to: '/getting-started/why-design-system' },
      { title: 'Purpose and benefits', to: '/getting-started/purpose-and-benefits' },
      { title: 'Improving UX through acquisition', to: '/getting-started/improving-ux-through-acquisition' },
      { title: 'Design principles', to: '/getting-started/principles' },
      { title: 'Design themes', to: '/getting-started/themes' },
    ],
  },
  {
    title: 'Set up',
    icon: 'download',
    body: 'Install it and build something.',
    links: [
      { title: 'Quick start', to: '/getting-started/quick-start' },
      { title: 'Installation', to: '/getting-started/installation' },
      { title: 'Best practices', to: '/getting-started/best-practices' },
      { title: 'Resources', to: '/getting-started/resources' },
    ],
  },
  { title: 'Learn the craft', icon: 'graduation-cap', body: 'Five foundations to design by.', links: FOUNDATIONS },
  {
    title: 'Take part',
    icon: 'users-round',
    body: 'Roll it out and give back.',
    links: [
      { title: 'Adopt', to: '/getting-started/adopt' },
      { title: 'Contribute', to: '/getting-started/contribute' },
      { title: 'Support and help', to: '/getting-started/support' },
      { title: 'Get in touch', to: '/getting-started/get-in-touch' },
    ],
  },
];

const featured = [
  { title: 'Quick start', to: '/getting-started/quick-start', art: 'site/quick-start', body: 'Step-by-step setup and installation.' },
  { title: 'Design principles', to: '/getting-started/principles', art: 'principles/design-principles', body: 'The principles behind consistent experiences.' },
  { title: 'Contribute', to: '/getting-started/contribute', art: 'site/contribute', body: 'Components, patterns, docs and feedback.' },
];
</script>
