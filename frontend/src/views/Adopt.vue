<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Adopt"
      lead="Learn how to successfully adopt the design system in your organization. Follow our proven approach to implementation and adoption."
      spot="site/adopt"
    />

    <PageSection title="Our approach">
      <PageLead>
        Adopting a design system takes careful planning, clear communication, and a phased approach. Ours is designed to minimize disruption while
        maximizing value: start small, demonstrate value, and gradually expand across teams and products.
      </PageLead>
    </PageSection>

    <PageSection title="The path to adoption" description="Four phases. Each one reaches more teams than the last." divided>
      <PhasePath :phases="phases" />
    </PageSection>

    <PageSection title="What helps adoption stick" divided>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <UiFeature v-for="practice in practices" :key="practice.title" :title="practice.title" :body="practice.body" :spot="practice.spot" card />
      </ul>
    </PageSection>

    <PageCta title="Ready to start adopting?" body="Begin with a pilot, or talk it through with the team.">
      <UiButton variant="primary" to="/getting-started/quick-start" trailing-icon="arrow-right">Start the quick start guide</UiButton>
      <UiButton to="/getting-started/get-in-touch" icon="headset">Get adoption support</UiButton>
    </PageCta>
  </PageShell>
</template>

<script setup>
import PhasePath from '../components/getting-started/PhasePath.vue';
import { PageCta, PageHeroPanel, PageLead, PageSection, PageShell, UiButton, UiFeature } from '../components/ui';

const phases = [
  {
    title: 'Discovery and planning',
    body: 'Understand your current state, identify opportunities, and create an adoption roadmap tailored to your organization.',
    steps: ['Audit existing components and patterns', 'Identify key stakeholders and champions', 'Define success metrics and goals', 'Create a phased rollout plan'],
  },
  {
    title: 'Pilot program',
    body: 'Start with a small pilot project to validate the approach, gather feedback, and demonstrate value.',
    steps: ['Select a pilot team or project', 'Set up the development environment', 'Build initial components or features', 'Collect feedback and measure impact'],
  },
  {
    title: 'Team expansion',
    body: 'Expand adoption to additional teams, providing training and support as you scale.',
    steps: ['Conduct training sessions', 'Establish design system governance', 'Create internal documentation', 'Set up support channels'],
  },
  {
    title: 'Organization-wide adoption',
    body: 'Scale adoption across the entire organization, establishing the design system as the standard.',
    steps: ['Migrate existing products', 'Establish the design system as the default', 'Create ongoing maintenance processes', 'Measure and optimize adoption metrics'],
  },
];

const practices = [
  { title: 'Build champions', spot: 'research/hcd-council', body: 'Identify and empower design system champions across teams who can advocate for adoption and help others get started.' },
  { title: 'Provide training', spot: 'site/quick-start', body: 'Offer training sessions, workshops, and documentation to help teams understand and use the design system effectively.' },
  { title: 'Gather feedback', spot: 'site/roadmap-feedback', body: 'Continuously collect feedback from teams using the design system and iterate based on their needs and experiences.' },
  { title: 'Measure success', spot: 'foundations/data-viz', body: 'Track adoption metrics, usage patterns, and impact to demonstrate value and identify areas for improvement.' },
];
</script>
