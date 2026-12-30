<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Building trust"
      lead="Trust is the foundation of great user experiences. Learn how to build trust through consistent design, clear communication, and reliable interactions."
      spot="site/building-trust"
    />

    <PageSection
      title="Trust, on one screen"
      description="Trust is earned through consistent, reliable, and transparent interactions. Here are four principles at work in an ordinary request form."
    >
      <AnnotatedScreen
        :notes="principles"
        description="Step 2 of 3 of a Request access form. It asks for a work email, and for a phone number with the reason beside it. A note explains what happens next, and the form says the draft is saved."
      >
        <p class="text-md font-semibold text-ink-strong">Request access</p>
        <p class="mb-5 text-ink-secondary">Step 2 of 3: your details</p>
        <div class="flex flex-col gap-5">
          <DemoPart :number="1">
            <UiInput label="Work email" model-value="name@agency.example" />
          </DemoPart>
          <DemoPart :number="4">
            <UiInput label="Phone number" hint="Only used to confirm it’s you." />
          </DemoPart>
          <DemoPart :number="2">
            <UiCallout title="What happens next">Your manager gets an email to approve the request.</UiCallout>
          </DemoPart>
          <DemoPart :number="3">
            <div class="flex flex-wrap items-center gap-3">
              <UiButton variant="primary" icon="send">Send request</UiButton>
              <UiButton icon="arrow-left">Back</UiButton>
              <span class="text-xs text-ink-secondary">Draft saved</span>
            </div>
          </DemoPart>
        </div>
      </AnnotatedScreen>
    </PageSection>

    <MoreFoundations />
  </PageShell>
</template>

<script setup>
import AnnotatedScreen from '../components/getting-started/AnnotatedScreen.vue';
import DemoPart from '../components/getting-started/DemoPart.vue';
import MoreFoundations from '../components/getting-started/MoreFoundations.vue';
import { PageHeroPanel, PageSection, PageShell, UiButton, UiCallout, UiInput } from '../components/ui';

const principles = [
  {
    title: 'Consistency',
    body: 'Consistent design patterns create familiarity and predictability. When users know what to expect, they feel more confident and trusting of your interface.',
    here: 'the same field and button styles as every other form.',
  },
  {
    title: 'Transparency',
    body: 'Clear communication about actions, states, and outcomes builds trust. Users should always understand what’s happening and what will happen next.',
    here: 'the next step is explained before you commit to it.',
  },
  {
    title: 'Reliability',
    body: 'Interfaces that work consistently and handle errors gracefully demonstrate reliability. Users trust systems that they can depend on.',
    here: 'your draft is saved, so an error won’t lose your work.',
  },
  {
    title: 'Security and privacy',
    body: 'Visual indicators of security and clear privacy policies help users feel safe. Trust is built when users know their data and interactions are protected.',
    here: 'the reason for asking sits beside the question.',
  },
];
</script>
