<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Design principles"
      lead="The core principles that guide our design decisions and ensure we create extraordinary experiences for all users."
      spot="principles/design-principles"
    />

    <PageSection>
      <PageStatement label="Why they matter">The user experience of our capabilities directly impacts the success of the mission.</PageStatement>
    </PageSection>

    <PageSection title="Our principles" description="Five commitments, and what each one means in practice." divided>
      <ol class="flex flex-col gap-12">
        <PrincipleSpread
          v-for="(principle, index) in principles"
          :key="principle.title"
          :title="principle.title"
          :spot="principle.art"
          :points="principle.points"
          :count="`${index + 1} of ${principles.length}`"
          :flip="index % 2 === 1"
        />
      </ol>
    </PageSection>

    <PageCta title="Put them to work" body="Ten design themes turn these principles into day-to-day practices.">
      <UiButton variant="primary" to="/getting-started/themes" trailing-icon="arrow-right">View design themes</UiButton>
    </PageCta>

    <PagePager :previous="{ to: '/getting-started/purpose-and-benefits', label: 'Purpose and benefits' }" :next="{ to: '/getting-started/themes', label: 'Design themes' }" />
  </PageShell>
</template>

<script setup>
import PrincipleSpread from '../components/getting-started/PrincipleSpread.vue';
import { PageCta, PageHeroPanel, PagePager, PageSection, PageShell, PageStatement, UiButton } from '../components/ui';

const principles = [
  {
    title: 'A user-centric organization',
    art: 'principles/user-centric',
    points: [
      'Our users are the experts; we listen to, conduct research with, collaborate, and explore their needs, pain points, and goals, early and often.',
      'We are driven to meet users and mission where they are, providing extraordinary experiences regardless of geographic location.',
    ],
  },
  {
    title: 'Utilize data-informed design processes',
    art: 'principles/data-informed',
    points: [
      'Our design decisions are directly informed by user feedback; we acknowledge design mistakes and communicate decisions transparently with stakeholders.',
      'We leverage industry-leading qualitative and quantitative mechanisms to gain user insights, continuously iterating based on feedback and results.',
    ],
  },
  {
    title: 'Design for all people and abilities',
    art: 'principles/design-for-all',
    points: [
      'Accessibility is foundational to the development process, integrated from the beginning to ensure our capabilities work for everyone.',
      'We understand our users come from a wide variety of experiences and demographics; we don’t just build for the “average” user.',
    ],
  },
  {
    title: 'Create consistent, integrated experiences',
    art: 'principles/consistent-and-integrated',
    points: [
      'We intentionally work across organizational bounds to ensure our capabilities work together, engaging mission partners to provide expertise in their fields.',
      'Our capabilities are living products, flexible and enduring, accounting for shifting mission priorities, security requirements, and user needs.',
    ],
  },
  {
    title: 'Raise the expectation for digital capabilities',
    art: 'principles/raise-expectations',
    points: [
      'We understand that people’s experiences with well-designed products can change their perception of engaging with Enterprise IT service providers.',
      'Our role as a service provider compels us to set the standard and train mission partners on best practices for designing capabilities.',
    ],
  },
];
</script>
