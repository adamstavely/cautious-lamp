<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Purpose and benefits"
      lead="Discover the core purpose of our design system and the tangible benefits it brings to your team, products, and users."
      spot="site/purpose-and-benefits"
    />

    <PageSection>
      <PageStatement label="Our purpose">
        We exist to empower teams to build exceptional digital experiences: less redundant work, fewer repeated decisions, and high standards for
        accessibility and usability in everything we ship.
      </PageStatement>
    </PageSection>

    <PageSection title="Six benefits" description="What the system gives your team, your products and your users." divided>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <UiFeature
          v-for="benefit in benefits"
          :key="benefit.title"
          :title="benefit.title"
          :body="benefit.body"
          :spot="benefit.spot"
          :spot-size="benefit.wide ? 'xl' : 'lg'"
          :row="benefit.wide"
          :center="benefit.wide"
          :class="{ 'lg:col-span-2': benefit.wide }"
          card
        />
      </ul>
    </PageSection>

    <PageCta title="Ready to experience the benefits?" body="Start using the design system today.">
      <UiButton variant="primary" to="/getting-started/quick-start" trailing-icon="arrow-right">Get started</UiButton>
      <UiButton to="/getting-started/adopt" icon="trending-up">Learn about adoption</UiButton>
    </PageCta>

    <PagePager :previous="{ to: '/getting-started/why-design-system', label: 'Why a design system?' }" :next="{ to: '/getting-started/principles', label: 'Design principles' }" />
  </PageShell>
</template>

<script setup>
import { PageCta, PageHeroPanel, PagePager, PageSection, PageShell, PageStatement, UiButton, UiFeature } from '../components/ui';

const benefits = [
  { title: 'Increased efficiency', spot: 'site/quick-start', wide: true, body: 'Reduce development time with pre-built, tested components. Teams can focus on solving unique problems instead of rebuilding common patterns.' },
  { title: 'Built-in quality', spot: 'site/best-practices', body: 'Every component includes accessibility features, performance optimizations, and best practices from the start.' },
  { title: 'Design consistency', spot: 'principles/consistent-and-integrated', body: 'A cohesive experience across products and platforms builds trust and reduces cognitive load.' },
  { title: 'Better collaboration', spot: 'research/hcd-council', wide: true, body: 'A shared language between design and engineering teams reduces miscommunication and enables faster iteration cycles.' },
  { title: 'Scalability', spot: 'site/atomic-design', wide: true, body: 'Scale design and development efficiently as your organization grows, with components and patterns that work across teams and products.' },
  { title: 'Cost savings', spot: 'laws/pareto-principle', body: 'Design decisions and component updates live in one place, which reduces maintenance costs and technical debt.' },
];
</script>
