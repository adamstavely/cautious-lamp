<template>
  <aside class="contacts" aria-label="Ways to get help">
    <UiGridPanel flush>
      <h2 class="contacts-label">Talk to us live</h2>
      <p class="contacts-hours">{{ hours }}</p>
      <p class="contacts-body">{{ body }}</p>
      <UiButton variant="primary" icon="calendar-clock" :href="inviteHref">Request an invite</UiButton>
    </UiGridPanel>
    <ul class="contacts-list">
      <li v-for="channel in channels" :key="channel.title" class="contacts-channel">
        <AppIcon :name="channel.icon" class="mt-0.5 text-lg text-ink-secondary" />
        <div class="min-w-0">
          <h3 class="contacts-title">{{ channel.title }}</h3>
          <p class="contacts-body">{{ channel.body }}</p>
          <UiLink v-if="channel.link" :to="channel.to" :href="channel.href" arrow>{{ channel.link }}</UiLink>
        </div>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { AppIcon, UiButton, UiGridPanel, UiLink } from '../ui';

/** Office hours, then the other ways to reach the team. A channel without a `link` is shown but goes nowhere yet; its body says so. */
defineProps({
  hours: { type: String, required: true },
  body: { type: String, required: true },
  inviteHref: { type: String, required: true },
  channels: { type: Array, required: true },
});
</script>

<style scoped>
.contacts {
  @apply min-w-0 rounded-card border border-line bg-surface-raised overflow-hidden;
}
.contacts-label {
  @apply text-sm font-medium text-ink-secondary;
}
.contacts-hours {
  @apply mt-1 mb-2 text-lg font-semibold leading-snug tracking-tight text-ink-strong;
}
.contacts-body {
  @apply mb-3 text-sm leading-relaxed text-ink-secondary;
}
.contacts-list {
  @apply border-t border-line divide-y divide-line;
}
.contacts-channel {
  @apply flex items-start gap-3 px-5 pt-4 pb-3;
}
.contacts-title {
  @apply text-sm font-semibold text-ink-strong;
}
</style>
