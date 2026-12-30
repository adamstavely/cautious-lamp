<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Improving UX through acquisition"
      lead="Learn how strategic design system adoption and user acquisition strategies work together to create exceptional user experiences that drive engagement and growth."
      spot="research/improving-ux-through-acquisition"
    />

    <PageSection title="The connection between UX and acquisition">
      <PageLead>
        When people have positive experiences with your products, they’re more likely to return, recommend your services, and become advocates. A design
        system makes every touchpoint deliver on that promise.
      </PageLead>
    </PageSection>

    <PageSection title="Where each strategy helps" description="Six strategies, placed along a user’s path." divided>
      <ol class="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-3">
        <StageColumn v-for="stage in stages" :key="stage.title" :title="stage.title" :icon="stage.icon" :items="stage.items" />
      </ol>
    </PageSection>

    <PageSection title="Implementation tips" description="Where to focus first." divided>
      <ul class="grid md:grid-cols-2 gap-4">
        <UiFeature v-for="tip in tips" :key="tip.title" :title="tip.title" :body="tip.body" :icon="tip.icon" card row />
      </ul>
    </PageSection>

    <PageCta title="Start improving UX and acquisition today" body="Bring the system to the moments that matter most.">
      <UiButton variant="primary" to="/getting-started/adopt" trailing-icon="arrow-right">Learn about adoption</UiButton>
      <UiButton to="/components" icon="blocks">Explore components</UiButton>
    </PageCta>
  </PageShell>
</template>

<script setup>
import StageColumn from '../components/getting-started/StageColumn.vue';
import { PageCta, PageHeroPanel, PageLead, PageSection, PageShell, UiButton, UiFeature } from '../components/ui';

const stages = [
  {
    title: 'First visit',
    icon: 'eye',
    items: [{ title: 'Optimize first impressions', spot: 'laws/aesthetic-usability-effect', body: 'Polished, professional first experiences immediately communicate quality and build trust with new users.' }],
  },
  {
    title: 'Sign-up',
    icon: 'user-plus',
    items: [{ title: 'Reduce friction', spot: 'laws/cognitive-load', body: 'Consistent, well-tested components reduce cognitive load and remove unnecessary steps.' }],
  },
  {
    title: 'Everyday use',
    icon: 'repeat',
    items: [
      { title: 'Ensure cross-platform consistency', spot: 'site/responsiveness', body: 'A seamless experience, however people reach your products.' },
      { title: 'Build trust through quality', spot: 'site/building-trust', body: 'Accessible components show care for users, which encourages engagement and referrals.' },
    ],
  },
  {
    title: 'Improving it',
    icon: 'refresh-cw',
    items: [{ title: 'Enable rapid iteration', spot: 'principles/data-informed', body: 'Test and optimize acquisition flows quickly, based on user data and feedback.' }],
  },
  {
    title: 'Sharing',
    icon: 'share-2',
    items: [{ title: 'Encourage sharing', spot: 'laws/peak-end-rule', body: 'Create moments and features that people want to share.' }],
  },
];

const tips = [
  { title: 'Focus on conversion points', icon: 'radar', body: 'Start with landing pages, sign-up flows, onboarding experiences, and core product interactions. These are the moments that make or break acquisition.' },
  { title: 'Measure and optimize', icon: 'chart-no-axes-combined', body: 'Track acquisition metrics alongside UX metrics, and use A/B testing to validate improvements.' },
  { title: 'Prioritize accessibility', icon: 'accessibility', body: 'Accessible design expands your potential user base and improves SEO. Components with built-in accessibility help you avoid excluding people.' },
  { title: 'Create delightful moments', icon: 'sparkles', body: 'Small, thoughtful interactions and polished details affect how people see a product, and how willing they are to engage.' },
];
</script>
