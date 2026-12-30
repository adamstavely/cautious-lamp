<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/getting-started', label: 'Getting started' }"
      title="Atomic design"
      lead="Build interfaces systematically using atomic design principles. Create reusable components from the smallest atoms to complete page templates."
      spot="site/atomic-design"
    />

    <PageSection title="What it is">
      <PageLead>
        Atomic design is a methodology for creating design systems.<UiCite :number="1" /> It breaks interfaces down into fundamental building blocks that can be combined to
        create more complex components.
      </PageLead>
    </PageSection>

    <PageSection title="Anatomy of a page" description="Every level is present in one finished screen." divided>
      <AnnotatedScreen
        :notes="levels"
        description="A Reports page. Its Search button is an atom, the search field with its button is a molecule, the header holding navigation and search is an organism, the layout of header, filters and results is a template, and the finished screen is a page."
      >
        <PageAnatomy />
      </AnnotatedScreen>
    </PageSection>

    <MoreFoundations />
    <PageSources :sources="sources" />
  </PageShell>
</template>

<script setup>
import AnnotatedScreen from '../components/getting-started/AnnotatedScreen.vue';
import MoreFoundations from '../components/getting-started/MoreFoundations.vue';
import PageAnatomy from '../components/getting-started/PageAnatomy.vue';
import { PageHeroPanel, PageLead, PageSection, PageShell, PageSources, UiCite } from '../components/ui';
import { SOURCES } from '../data/sources.js';

// In the order the page cites them
const sources = [SOURCES.atomicDesign];

const levels = [
  { title: 'Atoms', body: 'The smallest building blocks: buttons, inputs, labels, and other basic HTML elements that can’t be broken down further.', here: 'the Search button.' },
  { title: 'Molecules', body: 'Simple combinations of atoms that form functional units, such as form fields with labels, search bars, and navigation items.', here: 'the field and its button, working together.' },
  { title: 'Organisms', body: 'Complex components made from molecules and atoms: headers, forms, card groups, and other substantial interface sections.', here: 'the header, with navigation and search.' },
  { title: 'Templates', body: 'Page-level objects that combine organisms to create the structure of a page. They focus on content structure rather than final content.', here: 'where the header, filters and results sit.' },
  { title: 'Pages', body: 'Specific instances of templates with real content. Pages are what users interact with, and where you test how well the design system works.', here: 'the finished screen, with real reports in it.' },
];
</script>
