<template>
  <li class="min-w-0" :class="{ 'sm:col-span-2': lead }">
    <a :href="`mailto:${email}`" class="contact" :class="{ 'contact-lead': lead }">
      <SpotArt :name="spot" :size="lead ? 'lg' : 'md'" />
      <span class="min-w-0">
        <span class="contact-title">{{ title }}</span>
        <span class="contact-body">{{ body }}</span>
        <!-- Let a long address wrap at the @ rather than mid-word -->
        <span class="contact-address">{{ email.split('@')[0] }}<wbr />@{{ email.split('@')[1] }}</span>
      </span>
    </a>
  </li>
</template>

<script setup>
import { SpotArt } from '../ui';

/** An address and what it's for; the whole card opens an email */
defineProps({
  title: { type: String, required: true },
  body: { type: String, required: true },
  email: { type: String, required: true },
  spot: { type: String, required: true },
  /** The main one: twice as wide */
  lead: { type: Boolean, default: false },
});
</script>

<style scoped>
.contact {
  @apply flex flex-col gap-3 h-full rounded-card border border-line bg-surface-raised p-5 transition-all hover:border-line-control hover:shadow-raised;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
.contact-lead {
  @apply sm:flex-row sm:items-center sm:gap-6;
}
.contact-title {
  @apply block text-md font-semibold text-ink-strong;
}
.contact-body {
  @apply block mt-1 text-sm leading-relaxed text-ink-secondary;
}
.contact-address {
  @apply block mt-3 text-sm font-medium text-link break-words;
}
</style>
