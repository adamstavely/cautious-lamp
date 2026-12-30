<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Design themes"
      lead="Actionable design themes that expand on our principles. They guide day-to-day design decisions and help teams create consistent, user-centered experiences."
      spot="foundations/design-themes"
    />

    <PageSection title="What a theme is">
      <PageLead>
        Design themes are specific, actionable guidelines that expand on our core principles. They provide concrete direction for design decisions,
        helping teams create experiences that are user-centric, accessible, consistent, and exceptional.
      </PageLead>
    </PageSection>

    <PageSection title="Ten themes at a glance" description="Two for every principle. Open one for its practices." divided>
      <ul class="flex flex-col gap-4">
        <ThemeRow v-for="(group, index) in groups" :key="group.title" v-bind="group" :open="index === 0" />
      </ul>
    </PageSection>

    <PageSources :sources="sources" />

    <PagePager :previous="{ to: '/getting-started/principles', label: 'Design principles' }" :next="{ to: '/getting-started/quick-start', label: 'Quick start' }" />
  </PageShell>
</template>

<script setup>
import ThemeRow from '../components/getting-started/ThemeRow.vue';
import { PageHeroPanel, PageLead, PagePager, PageSection, PageShell, PageSources } from '../components/ui';
import { SOURCES } from '../data/sources.js';

// In the order the page cites them
const sources = [SOURCES.wcag];

const groups = [
  {
    title: 'User-centric',
    spot: 'principles/user-centric',
    principle: 'A user-centric organization',
    themes: [
      {
        title: 'Research-driven design',
        body: 'Every design decision should be informed by user research, not assumptions. Conduct research early and often throughout the design process.',
        practices: [
          'Conduct user interviews and usability testing before, during, and after design',
          'Use quantitative data to validate qualitative insights',
          'Document research findings and make them accessible to the team',
          'Prioritize user needs over personal preferences or assumptions',
        ],
      },
      {
        title: 'Meet users where they are',
        body: 'Design experiences that accommodate users’ contexts, constraints, and environments, whether they’re in an office, in the field, or working remotely.',
        practices: [
          'Design for multiple devices and screen sizes',
          'Consider network conditions and offline capabilities',
          'Account for different work environments and contexts',
          'Provide flexible workflows that adapt to user preferences',
        ],
      },
    ],
  },
  {
    title: 'Data-informed',
    spot: 'principles/data-informed',
    principle: 'Utilize data-informed design processes',
    themes: [
      {
        title: 'Transparent decision-making',
        body: 'Acknowledge when designs don’t work as expected and communicate the reasoning behind decisions to stakeholders and users.',
        practices: [
          'Document design decisions and the data that informed them',
          'Share learnings from failed experiments with the team',
          'Be honest about limitations and trade-offs',
          'Create feedback loops for continuous improvement',
        ],
      },
      {
        title: 'Continuous iteration',
        body: 'Use qualitative and quantitative data to continuously improve designs. No design is ever “done”: it evolves based on user feedback and changing needs.',
        practices: [
          'Set up analytics and monitoring from day one',
          'Regularly review user feedback and usage patterns',
          'Plan for iterative releases rather than big-bang launches',
          'Use A/B testing and experimentation to validate improvements',
        ],
      },
    ],
  },
  {
    title: 'Design for all',
    spot: 'principles/design-for-all',
    principle: 'Design for all people and abilities',
    themes: [
      {
        title: 'Accessibility first',
        body: 'Accessibility is not an afterthought. It’s integrated into every stage of the design and development process, ensuring our capabilities work for everyone.',
        practices: [
          'Test with assistive technologies throughout development',
          { text: 'Ensure WCAG 2.1 AA compliance as a minimum standard', cite: 1 },
          'Design keyboard-accessible interfaces',
          'Provide alternative text, captions, and transcripts',
          'Use semantic HTML and ARIA attributes appropriately',
        ],
      },
      {
        title: 'Inclusive by design',
        body: 'Design for the full spectrum of human diversity: different abilities, backgrounds, experiences, and contexts. Don’t design for an “average” user that doesn’t exist.',
        practices: [
          'Include diverse users in research and testing',
          'Consider cultural, linguistic, and regional differences',
          'Design for various technical skill levels',
          'Provide multiple ways to accomplish tasks',
          'Use inclusive language and imagery',
        ],
      },
    ],
  },
  {
    title: 'Consistent, integrated',
    spot: 'principles/consistent-and-integrated',
    principle: 'Create consistent, integrated experiences',
    themes: [
      {
        title: 'Cross-organizational collaboration',
        body: 'Work across organizational boundaries to ensure capabilities work together seamlessly. Engage mission partners to leverage their domain expertise.',
        practices: [
          'Establish shared design patterns and components',
          'Create clear APIs and integration points',
          'Document integration requirements and guidelines',
          'Regularly sync with partner teams on design decisions',
        ],
      },
      {
        title: 'Living products',
        body: 'Design flexible, enduring systems that can adapt to shifting mission priorities, security requirements, and user needs without requiring complete redesigns.',
        practices: [
          'Build modular, composable components',
          'Design for extensibility and customization',
          'Plan for versioning and migration paths',
          'Create flexible layouts that adapt to content',
          'Document deprecation policies and upgrade paths',
        ],
      },
    ],
  },
  {
    title: 'Raise expectations',
    spot: 'principles/raise-expectations',
    principle: 'Raise the expectation for digital capabilities',
    themes: [
      {
        title: 'Exceptional experiences',
        body: 'Well-designed products can transform how people perceive Enterprise IT. Every interaction should feel polished, thoughtful, and delightful, not just functional.',
        practices: [
          'Pay attention to micro-interactions and transitions',
          'Use thoughtful animations that enhance understanding',
          'Provide clear, helpful feedback for all user actions',
          'Design for emotional connection, not just efficiency',
          'Polish details that show care and attention',
        ],
      },
      {
        title: 'Setting the standard',
        body: 'As a service provider, we have a responsibility to set the standard for digital capabilities and train mission partners on design best practices.',
        practices: [
          'Document and share design patterns and best practices',
          'Provide training and resources for mission partners',
          'Create reusable components and templates',
          'Establish design review processes and guidelines',
          'Lead by example in all design work',
        ],
      },
    ],
  },
];
</script>
