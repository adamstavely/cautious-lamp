<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Get in touch"
      lead="Have questions, feedback, or need support? We’re here to help. Reach out to our team and join the conversation."
      spot="site/get-in-touch"
    />

    <PageSection title="How soon you’ll hear back">
      <ReplyTimes :times="responseTimes" />
    </PageSection>

    <PageSection title="Ways to reach us" description="Each address goes to the people who can answer it. Links open your email app." divided>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ContactCard v-for="(channel, index) in channels" :key="channel.title" v-bind="channel" :lead="index === 0" />
      </ul>
      <p class="mt-5 text-sm text-ink-secondary">Community discussions don’t have a link yet.</p>
    </PageSection>

    <PageSection title="How we can help" divided>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <UiFeature v-for="item in help" :key="item.title" :title="item.title" :icon="item.icon" card />
      </ul>
    </PageSection>

    <PageCta title="Looking for an answer now?" body="Common questions and office hours are on the support page.">
      <UiButton variant="primary" to="/getting-started/support" trailing-icon="arrow-right">View support resources</UiButton>
    </PageCta>
  </PageShell>
</template>

<script setup>
import ContactCard from '../components/getting-started/ContactCard.vue';
import ReplyTimes from '../components/getting-started/ReplyTimes.vue';
import { PageCta, PageHeroPanel, PageSection, PageShell, UiButton, UiFeature } from '../components/ui';
import { CONTACTS } from '../data/contacts.js';

const responseTimes = [
  { label: 'Support', value: 'Within 24 hours', days: 1 },
  { label: 'Feedback', value: 'Acknowledged within 48 hours', days: 2 },
  { label: 'General inquiry', value: 'Within 3 to 5 business days', days: 5 },
];

const channels = [
  { title: 'Support', spot: 'site/support', email: CONTACTS.support, body: 'Need help with implementation or have technical questions? Our support team is ready to assist.' },
  { title: 'Feedback', spot: 'site/roadmap-feedback', email: CONTACTS.feedback, body: 'Share your ideas, suggestions, or report issues.' },
  { title: 'Documentation', spot: 'site/writing-content', email: CONTACTS.docs, body: 'Report errors in our documentation, or suggest ways to improve it.' },
  { title: 'Partnerships', spot: 'site/building-trust', email: CONTACTS.partnerships, body: 'Interested in partnering or collaborating? Let’s explore how we can work together.' },
  { title: 'General inquiry', spot: 'research/conducting-interviews', email: CONTACTS.general, body: 'For all other questions or inquiries.' },
];

const help = [
  { title: 'Technical implementation guidance', icon: 'wrench' },
  { title: 'Best practices and recommendations', icon: 'badge-check' },
  { title: 'Component customization support', icon: 'sliders-horizontal' },
  { title: 'Adoption strategy consultation', icon: 'trending-up' },
];
</script>
