<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Usability"
      lead="Create interfaces that are intuitive, efficient, and accessible. Usability ensures users can accomplish their goals with ease and satisfaction."
      spot="research/usability"
    />

    <PageSection title="Five qualities, one form">
      <template #description>See how each quality<UiCite :number="1" /> shows up in something people do every day.</template>
      <AnnotatedScreen
        :notes="qualities"
        description="A Book a room form. The date field shows its format, recently used rooms are offered first, the end time only offers valid times, the buttons sit in their usual place, and a message confirms the booking."
      >
        <p class="mb-5 text-md font-semibold text-ink-strong">Book a room</p>
        <div class="flex flex-col gap-5">
          <DemoPart :number="1">
            <UiInput label="Date" model-value="04/28/2026" hint="Month, day and year" />
          </DemoPart>
          <DemoPart :number="2">
            <p class="mb-2 text-sm font-medium text-ink">Recent rooms</p>
            <div class="flex flex-wrap gap-2">
              <DemoWord>Room 204</DemoWord>
              <DemoWord>Room 118</DemoWord>
            </div>
          </DemoPart>
          <DemoPart :number="4">
            <UiInput label="End time" model-value="3:00 PM" hint="Only times after your 2:00 PM start are offered" />
          </DemoPart>
          <DemoPart :number="3">
            <div class="flex flex-wrap gap-3">
              <UiButton variant="primary" icon="calendar-check">Book room</UiButton>
              <UiButton>Cancel</UiButton>
            </div>
          </DemoPart>
          <DemoPart :number="5">
            <UiCallout tone="success" title="Room 204 is yours">It’s on your calendar.</UiCallout>
          </DemoPart>
        </div>
      </AnnotatedScreen>
    </PageSection>

    <MoreFoundations />

    <PageSources :sources="sources" />

    <PageCta title="See it with real users" body="Usability testing shows which of these qualities needs work.">
      <UiButton variant="primary" to="/hcd/research-methods" trailing-icon="arrow-right">Plan a usability test</UiButton>
    </PageCta>
  </PageShell>
</template>

<script setup>
import AnnotatedScreen from '../components/getting-started/AnnotatedScreen.vue';
import DemoPart from '../components/getting-started/DemoPart.vue';
import DemoWord from '../components/getting-started/DemoWord.vue';
import MoreFoundations from '../components/getting-started/MoreFoundations.vue';
import { PageCta, PageHeroPanel, PageSection, PageShell, PageSources, UiButton, UiCallout, UiCite, UiInput } from '../components/ui';
import { SOURCES } from '../data/sources.js';

// In the order the page cites them
const sources = [SOURCES.usability];

const qualities = [
  {
    title: 'Learnability',
    body: 'Interfaces should be easy to learn for new users. Use familiar patterns, clear labels, and helpful guidance to reduce the learning curve.',
    here: 'the hint shows the date format before anyone gets it wrong.',
  },
  {
    title: 'Efficiency',
    body: 'Once learned, interfaces should allow users to accomplish tasks quickly. Optimize workflows, reduce steps, and provide shortcuts for experienced users.',
    here: 'rooms you booked recently are one click away.',
  },
  {
    title: 'Memorability',
    body: 'Users should be able to remember how to use the interface after a period of not using it. Consistent patterns and clear visual hierarchy aid memorability.',
    here: 'the buttons have the same order and place as in every form.',
  },
  {
    title: 'Error prevention and recovery',
    body: 'Design to prevent errors and provide clear paths to recovery when errors occur. Validation, confirmation dialogs, and undo functionality improve usability.',
    here: 'an end time before the start can’t be chosen.',
  },
  {
    title: 'Satisfaction',
    body: 'Users should find the interface pleasant and satisfying to use. Thoughtful design, smooth interactions, and positive feedback contribute to user satisfaction.',
    here: 'a clear message confirms the booking.',
  },
];
</script>
