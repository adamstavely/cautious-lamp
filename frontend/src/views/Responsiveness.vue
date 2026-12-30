<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Responsiveness"
      lead="Create interfaces that adapt seamlessly across all devices and screen sizes. Our responsive design system ensures optimal experiences from mobile to desktop."
      spot="site/responsiveness"
    />

    <PageSection title="One screen, three devices" description="The same page of reports, laid out for the space it has.">
      <UiGridPanel>
        <ul class="grid sm:grid-cols-12 items-end gap-6">
          <DeviceFrame v-for="device in devices" :key="device.title" v-bind="device" />
        </ul>
      </UiGridPanel>
    </PageSection>

    <PageSection title="How we get there" divided>
      <template #description>Four principles behind every responsive layout.<UiCite :number="1" /></template>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <UiFeature v-for="item in principles" :key="item.title" :title="item.title" :body="item.body" :icon="item.icon" card />
      </ul>
    </PageSection>

    <PageSection title="Breakpoints" divided>
      <template #description>Start with the base layout, then add at each width that needs it.<UiCite :number="2" /></template>
      <BreakpointTable />
    </PageSection>

    <MoreFoundations />
    <PageSources :sources="sources" />
  </PageShell>
</template>

<script setup>
import BreakpointTable from '../components/getting-started/BreakpointTable.vue';
import DeviceFrame from '../components/getting-started/DeviceFrame.vue';
import MoreFoundations from '../components/getting-started/MoreFoundations.vue';
import { PageHeroPanel, PageSection, PageShell, PageSources, UiCite, UiFeature, UiGridPanel } from '../components/ui';
import { SOURCES } from '../data/sources.js';

// In the order the page cites them
const sources = [SOURCES.responsive, SOURCES.breakpoints];

const devices = [
  { title: 'Phone', body: 'One column, menu collapsed', columns: 1 },
  { title: 'Tablet', body: 'Two columns', columns: 2 },
  { title: 'Desktop', body: 'Three columns', columns: 3 },
];

const principles = [
  {
    title: 'Mobile-first approach',
    icon: 'smartphone',
    body: 'Start with mobile designs and progressively enhance for larger screens. This ensures core functionality works on all devices and improves performance.',
  },
  {
    title: 'Flexible layouts',
    icon: 'layout-grid',
    body: 'Use flexible grids and containers that adapt to different screen sizes. Our spacing system and layout components adjust to available space.',
  },
  {
    title: 'Breakpoint system',
    icon: 'ruler',
    body: 'Our standardized breakpoints keep responsive behavior consistent across all components. Use them to adapt layouts at key screen sizes.',
  },
  {
    title: 'Touch-friendly interactions',
    icon: 'hand',
    body: 'Design interactions that work well on touch devices. Size and space buttons and interactive elements for touch targets.',
  },
];
</script>
