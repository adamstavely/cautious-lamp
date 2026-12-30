<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Why a design system?"
      lead="A design system is more than a collection of components. It’s a shared language that enables teams to build better products faster, while ensuring consistency and quality at scale."
      spot="site/why-design-system"
    />

    <PageSection title="See the difference" description="Six reasons, shown rather than told.">
      <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ReasonCard v-for="reason in reasons" :key="reason.title" :title="reason.title" :body="reason.body" :wide="reason.wide">
          <DemoScreen v-if="reason.demo === 'consistency'" bare description="Four Save buttons that each look different become four identical ones.">
            <div class="flex flex-wrap items-center justify-center gap-3">
              <StrayButton look="square">SAVE</StrayButton>
              <StrayButton look="round">Save</StrayButton>
              <StrayButton look="outline">save it</StrayButton>
              <StrayButton look="plain">Save</StrayButton>
            </div>
            <div class="flex justify-center my-3"><AppIcon name="arrow-down" class="text-xl text-ink-secondary" /></div>
            <div class="flex flex-wrap justify-center gap-3">
              <UiButton v-for="n in 4" :key="n" variant="primary" icon="check">Save</UiButton>
            </div>
          </DemoScreen>
          <DemoScreen v-else-if="reason.demo === 'quality'" bare description="An email field with a visible label, a hint and an error message that says how to fix it.">
            <UiInput label="Work email" model-value="name@agency" error="Add the ending, such as .gov" />
          </DemoScreen>
          <DemoScreen v-else-if="reason.demo === 'speed'" bare description="A short form made from a ready-built field and two buttons.">
            <UiInput label="Email" model-value="name@agency.example" />
            <div class="flex gap-2 mt-3">
              <UiButton variant="primary" icon="send">Send</UiButton>
              <UiButton>Cancel</UiButton>
            </div>
          </DemoScreen>
          <DemoScreen v-else-if="reason.demo === 'language'" bare description="What design calls a primary button is written variant=primary in code.">
            <div class="flex flex-wrap items-center justify-center gap-3">
              <DemoWord>Primary button</DemoWord>
              <span class="text-ink-secondary">=</span>
              <DemoWord code>variant="primary"</DemoWord>
            </div>
          </DemoScreen>
          <DemoScreen v-else-if="reason.demo === 'scale'" bare description="Eight screens that share one structure."><ScreenThumbs /></DemoScreen>
          <SpotArt v-else name="laws/aesthetic-usability-effect" size="lg" />
        </ReasonCard>
      </ul>
    </PageSection>

    <PageSection title="What makes this system different" divided>
      <ul class="grid md:grid-cols-2 gap-x-10 gap-y-8">
        <UiFeature v-for="trait in traits" :key="trait.title" :title="trait.title" :body="trait.body" :spot="trait.spot" :cite="trait.cite" row />
      </ul>
    </PageSection>

    <PageSources :sources="sources" />

    <PagePager :previous="{ to: '/getting-started', label: 'Getting started' }" :next="{ to: '/getting-started/purpose-and-benefits', label: 'Purpose and benefits' }" />
  </PageShell>
</template>

<script setup>
import DemoScreen from '../components/getting-started/DemoScreen.vue';
import DemoWord from '../components/getting-started/DemoWord.vue';
import ReasonCard from '../components/getting-started/ReasonCard.vue';
import ScreenThumbs from '../components/getting-started/ScreenThumbs.vue';
import StrayButton from '../components/getting-started/StrayButton.vue';
import { AppIcon, PageHeroPanel, PagePager, PageSection, PageShell, PageSources, SpotArt, UiButton, UiFeature, UiInput } from '../components/ui';
import { SOURCES } from '../data/sources.js';

// In the order the page cites them
const sources = [SOURCES.wcag];

const reasons = [
  { title: 'Ensure consistency', demo: 'consistency', wide: true, body: 'Shared components and design tokens create one experience across all products and platforms, building trust and reducing cognitive load for users.' },
  { title: 'Maintain quality', demo: 'quality', body: 'Accessibility, performance and best practices are built in, so every component meets our standards from day one.' },
  { title: 'Build faster', demo: 'speed', body: 'Pre-built components and patterns mean less time spent on repetitive tasks.' },
  { title: 'Enable collaboration', demo: 'language', wide: true, body: 'A shared language and common components break down silos between design and engineering, enabling faster iteration.' },
  { title: 'Scale with confidence', demo: 'scale', wide: true, body: 'New teams onboard quickly, and existing teams stay consistent as product portfolios grow.' },
  { title: 'Focus on innovation', demo: '', body: 'With the fundamentals handled, teams are free to solve the unique problems that matter.' },
];

const traits = [
  { title: 'User-centric by design', spot: 'principles/user-centric', body: 'Every component, pattern, and guideline is informed by real user research and testing. We design with and for our users, so every element solves a real problem.' },
  { title: 'Accessibility built in',
    cite: 1, spot: 'principles/design-for-all', body: 'Accessibility is foundational. Every component meets WCAG 2.1 AA standards, so our capabilities work for everyone, regardless of ability or context.' },
  { title: 'Living and evolving', spot: 'principles/data-informed', body: 'The system evolves with user feedback, changing needs, and new technologies. We keep improving and expanding it to serve our mission better.' },
  { title: 'Mission-aligned', spot: 'principles/raise-expectations', body: 'The user experience of our capabilities directly impacts the success of the mission. This system helps teams build experiences that serve users effectively.' },
];
</script>
