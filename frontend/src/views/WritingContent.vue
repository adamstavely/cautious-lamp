<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Writing and content"
      lead="Clear, concise, and user-focused content is essential for great user experiences. Learn how to write effective copy that guides and supports users."
      spot="site/writing-content"
    />

    <PageSection title="Watch one message get better" description="The same notice, edited with all five guidelines.">
      <div class="grid lg:grid-cols-2 items-start gap-6">
        <UiGridPanel>
          <EditedMessage :lines="lines">
            <p class="mb-1 text-md font-semibold text-ink-strong">Change your password by Friday</p>
            <p>Your password stops working on Friday. Sign in to choose a new one. For help, <span class="text-link underline underline-offset-4">read the password guide</span>.</p>
          </EditedMessage>
        </UiGridPanel>
        <NumberedNotes :notes="guidelines" />
      </div>
    </PageSection>

    <MoreFoundations />
    <PageSources :sources="sources" />
  </PageShell>
</template>

<script setup>
import EditedMessage from '../components/getting-started/EditedMessage.vue';
import MoreFoundations from '../components/getting-started/MoreFoundations.vue';
import NumberedNotes from '../components/getting-started/NumberedNotes.vue';
import { PageHeroPanel, PageSection, PageShell, PageSources, UiGridPanel } from '../components/ui';
import { SOURCES } from '../data/sources.js';

// In the order the page cites them
const sources = [SOURCES.plainLanguage, SOURCES.linkPurpose];

// Each edit carries the number of the guideline behind it
const lines = [
  [{ from: 'Notice of credential expiry', to: 'Change your password by Friday', note: 4 }],
  [
    { from: 'The user’s', to: 'Your', note: 2 },
    { text: ' password ' },
    { from: 'will be subject to deactivation upon expiry of the current period', to: 'stops working on Friday', note: 1 },
    { text: '. ' },
    { from: 'Log on', to: 'Sign in', note: 3 },
    { text: ' to choose a new one. For help, ' },
    { from: 'click here', to: 'read the password guide', note: 5 },
    { text: '.' },
  ],
];

const guidelines = [
  {
    title: 'Clarity and simplicity',
    cite: 1,
    body: 'Use plain language and avoid jargon. Write in a way that’s easy to understand, using short sentences and clear structure. Users should never have to guess what you mean.',
  },
  {
    title: 'User-centered language',
    body: 'Write from the user’s perspective. Use “you” and “your” to speak directly to users. Focus on what users can do and what benefits they’ll receive.',
  },
  {
    title: 'Consistency',
    body: 'Maintain consistent terminology, tone, and style throughout your interface. Consistency in language helps users build understanding and trust.',
  },
  {
    title: 'Action-oriented',
    body: 'Use active voice and action verbs. Button labels and calls-to-action should clearly indicate what will happen when users interact with them.',
  },
  {
    title: 'Accessibility in content',
    cite: 2,
    body: 'Write content that’s accessible to all users. Use descriptive link text, provide alt text for images, and ensure content is readable by screen readers.',
  },
];
</script>
