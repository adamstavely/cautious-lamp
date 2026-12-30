<template>
  <PageSection title="More foundations" description="The other principles the design system is built on." divided>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <UiCard v-for="page in others" :key="page.to" :to="page.to" :title="page.title" :spot="page.spot" compact>{{ page.body }}</UiCard>
    </div>
  </PageSection>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { FOUNDATIONS } from '../../data/foundations.js';
import { PageSection, UiCard } from '../ui';

/** Links from one foundations page to the other four */
const route = useRoute();
const others = computed(() => FOUNDATIONS.filter((page) => page.to !== route.path));
</script>
