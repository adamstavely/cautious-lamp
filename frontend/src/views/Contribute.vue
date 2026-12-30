<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Contribute"
      lead="Help us build and improve the design system. Whether you’re contributing components, patterns, documentation, or feedback, your contributions make the system better for everyone."
      spot="site/contribute"
    />

    <PageSection title="How it works" description="From proposal to release in five steps.">
      <UiRoute :stops="overview" />
    </PageSection>

    <PageSection title="Your contribution, start to finish" description="The standards sit next to the step where you need them." divided>
      <ol>
        <UiStep v-for="(step, index) in steps" :key="step.id" :number="index + 1" :title="step.title" :body="step.body">
          <div v-if="step.id === 'propose'" class="flex flex-col gap-6">
            <UiBullets :items="step.items" />
            <ul class="grid md:grid-cols-2 gap-4" aria-label="What you can contribute">
              <UiFeature v-for="way in ways" :key="way.title" :title="way.title" :body="way.body" :icon="way.icon" :cite="way.cite" heading-tag="h4" card row>
                {{ way.items.join(' · ') }}
              </UiFeature>
            </ul>
          </div>

          <UiCallout v-else-if="step.id === 'agree'" icon="message-square-text" title="Wait for approval before you build">
            It keeps the work aligned with the design system’s goals.
          </UiCallout>

          <ul v-else-if="step.id === 'create'" class="grid md:grid-cols-3 gap-4" aria-label="Standards">
            <UiFeature v-for="standard in standards" :key="standard.title" :title="standard.title" heading-tag="h4" card>
              <UiBullets :items="standard.items" />
            </UiFeature>
          </ul>

          <ContributionForm v-else-if="step.id === 'submit'" />

          <UiBullets v-else :items="reviewProcess" />
        </UiStep>
      </ol>
    </PageSection>

    <PageSources :sources="sources" />

    <PageCta title="Not sure where to start?" body="Talk to the design system team before you build.">
      <UiButton variant="primary" to="/getting-started/get-in-touch" icon="mail">Contact the team</UiButton>
      <UiButton to="/getting-started/best-practices" icon="book-open">Best practices</UiButton>
    </PageCta>
  </PageShell>
</template>

<script setup>
import ContributionForm from '../components/getting-started/ContributionForm.vue';
import { PageCta, PageHeroPanel, PageSection, PageShell, PageSources, UiBullets, UiButton, UiCallout, UiFeature, UiRoute, UiStep } from '../components/ui';
import { SOURCES } from '../data/sources.js';

// In the order the page cites them
const sources = [SOURCES.designTokens, SOURCES.wcag];

const ways = [
  {
    title: 'Components',
    icon: 'blocks',
    body: 'Propose new components or improve existing ones. Make sure they follow our design principles, accessibility standards, and component patterns.',
    items: ['New component proposals', 'Component enhancements', 'Bug fixes and improvements', 'Accessibility improvements'],
  },
  {
    title: 'Design tokens',
    icon: 'swatch-book',
    cite: 1,
    body: 'Contribute new design tokens, update existing ones, or propose changes to our token structure. All tokens must follow DTCG standards.',
    items: ['New color, spacing, or typography tokens', 'Token value updates', 'Token structure improvements', 'Token documentation'],
  },
  {
    title: 'Patterns',
    icon: 'layout-template',
    body: 'Share design patterns, layouts, and interaction patterns that solve common problems. Document use cases and best practices.',
    items: ['New design patterns', 'Pattern documentation', 'Use case examples', 'Pattern improvements'],
  },
  {
    title: 'Documentation',
    icon: 'book-open',
    body: 'Improve documentation, add examples, fix typos, or clarify guidelines. Great documentation helps everyone use the system effectively.',
    items: ['Documentation improvements', 'Code examples and demos', 'Guideline clarifications', 'Translation and localization'],
  },
  {
    title: 'Feedback and issues',
    icon: 'message-square-warning',
    body: 'Report bugs, suggest improvements, or request new features. Your feedback helps us prioritize and improve the system.',
    items: ['Bug reports', 'Feature requests', 'Usability feedback', 'Accessibility issues'],
  },
  {
    title: 'Tools and resources',
    icon: 'wrench',
    body: 'Contribute new tools, improve existing ones, or create resources that help teams work more effectively with the design system.',
    items: ['New design tools', 'CLI improvements', 'SDK enhancements', 'Integration examples'],
  },
];

const steps = [
  {
    id: 'propose',
    title: 'Propose your contribution',
    icon: 'message-square-text',
    summary: 'Open an issue or discussion before you start work.',
    body: 'Create an issue or discussion before starting work. This helps ensure alignment with design system goals and prevents duplicate work. Include:',
    items: ['Description of the contribution', 'Use case or problem it solves', 'Design mockups or examples (if applicable)', 'Any questions or concerns'],
  },
  {
    id: 'agree',
    title: 'Get feedback and approval',
    icon: 'messages-square',
    summary: 'Settle the approach with the team.',
    body: 'Expect questions and suggestions from the design system team and other contributors. Address them, and get approval before proceeding with implementation.',
  },
  {
    id: 'create',
    title: 'Create your contribution',
    icon: 'hammer',
    summary: 'Build it to the shared standards.',
    body: 'Follow the standards your contribution will be reviewed against, and include examples and use cases.',
  },
  {
    id: 'submit',
    title: 'Submit for review',
    icon: 'git-pull-request',
    summary: 'Open a pull request.',
    body: 'Create a pull request with a clear description, a link to the original issue, and any relevant screenshots or examples. You can open one from here: pick a template and add your files.',
  },
  {
    id: 'merge',
    title: 'Iterate and merge',
    icon: 'git-merge',
    summary: 'Respond to review, then it ships.',
    body: 'Address review feedback and work with reviewers until your contribution is ready. Once approved, it will be merged into the design system and released. Along the way:',
  },
];

const overview = steps.map((step) => ({ title: step.title, body: step.summary, icon: step.icon }));

const standards = [
  {
    title: 'Code standards',
    items: [
      'Follow our coding style guide and conventions',
      'Write clean, maintainable, and well-documented code',
      'Include unit tests and integration tests',
      'Ensure all tests pass before submitting',
      'Follow semantic versioning for breaking changes',
    ],
  },
  {
    title: 'Design standards',
    items: [
      'Adhere to our design principles and themes',
      'Use existing design tokens (colors, spacing, typography)',
      { text: 'Ensure WCAG 2.1 AA accessibility compliance', cite: 2 },
      'Follow component patterns and conventions',
      'Provide design mockups and specifications',
    ],
  },
  {
    title: 'Documentation standards',
    items: [
      'Write clear, concise documentation',
      'Include usage examples and code snippets',
      'Document props, APIs, and configuration options',
      'Provide accessibility notes and considerations',
      'Include migration guides for breaking changes',
    ],
  },
];

const reviewProcess = [
  'All contributions require review and approval',
  'Be responsive to feedback and questions',
  'Address all review comments before merging',
  'Maintain a respectful and collaborative tone',
  'Be patient: reviews may take time',
];
</script>
