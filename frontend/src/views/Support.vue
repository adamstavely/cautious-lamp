<template>
  <PageShell>
    <PageHeroPanel
      eyebrow="Getting started"
      title="Support and help"
      lead="Get help when you need it. Find answers to common questions, report issues, or contact the design system team."
      spot="site/support"
    />

    <PageSection>
      <div class="grid lg:grid-cols-3 items-start gap-8">
        <div class="lg:col-span-2 min-w-0">
          <UiPanel title="Common questions" flush>
            <UiDisclosure title="How do I customize components?" open>
              Most components support customization through props and variants. For more advanced customization, you can extend components or use design
              tokens to create your own variants. See the <UiLink to="/getting-started/best-practices">best practices</UiLink> guide for details.
            </UiDisclosure>
            <UiDisclosure title="Can I use components in my existing project?">
              Yes. The design system is framework-agnostic and can be integrated into Vue, React, Angular, and vanilla JavaScript projects. See the
              <UiLink to="/getting-started/installation">installation</UiLink> guide for framework-specific instructions.
            </UiDisclosure>
            <UiDisclosure title="How do I report a bug or request a feature?">
              Use our feedback system or create an issue in the GitHub repository. For feature requests, you can also use the
              <UiLink to="/feedback">roadmap and feedback</UiLink> page.
            </UiDisclosure>
            <UiDisclosure title="Is the design system accessible?">
              Yes. All components are built to meet WCAG 2.1 AA standards.<UiCite :number="1" /> However, proper implementation is key: always use components as documented and
              provide appropriate labels and ARIA attributes when needed.
            </UiDisclosure>
            <UiDisclosure title="How often is the design system updated?">
              We release regular updates with new components, improvements, and bug fixes. Major version updates are announced in advance, and we maintain
              backward compatibility when possible. Check the <UiLink to="/feedback">roadmap</UiLink> for upcoming features.
            </UiDisclosure>
            <template #footer>
              <span class="text-sm">Question not here?</span>
              <UiLink :href="`mailto:${CONTACTS.support}`" arrow>Email the team</UiLink>
            </template>
          </UiPanel>
        </div>
        <ContactPanel :hours="OFFICE_HOURS" :body="hoursBody" :invite-href="officeHoursInvite" :channels="channels" />
      </div>
    </PageSection>

    <PageSection title="Try these first" divided>
      <div class="grid sm:grid-cols-3 gap-4">
        <UiCard v-for="guide in guides" :key="guide.to" :to="guide.to" :title="guide.title" :spot="guide.spot" compact>{{ guide.body }}</UiCard>
      </div>
    </PageSection>
    <PageSources :sources="sources" />
  </PageShell>
</template>

<script setup>
import ContactPanel from '../components/getting-started/ContactPanel.vue';
import { PageHeroPanel, PageSection, PageShell, PageSources, UiCard, UiCite, UiDisclosure, UiLink, UiPanel } from '../components/ui';
import { SOURCES } from '../data/sources.js';
import { CONTACTS, OFFICE_HOURS, officeHoursInvite } from '../data/contacts.js';

// In the order the page cites them
const sources = [SOURCES.wcag];

const guides = [
  { title: 'Installation', to: '/getting-started/installation', spot: 'site/installation', body: 'Troubleshooting for setup problems.' },
  { title: 'Best practices', to: '/getting-started/best-practices', spot: 'site/best-practices', body: 'Customizing the right way.' },
  { title: 'Resources', to: '/getting-started/resources', spot: 'site/resources', body: 'Tools and packages.' },
];

const channels = [
  { title: 'Email support', icon: 'mail', body: 'For detailed questions and support requests.', link: 'Send email', href: `mailto:${CONTACTS.support}` },
  { title: 'Report an issue', icon: 'bug', body: 'Found a bug? Report it on GitHub or through our feedback system.', link: 'Report an issue', to: '/feedback' },
  { title: 'Live chat', icon: 'message-square', body: 'Not available yet.' },
  { title: 'Community forum', icon: 'messages-square', body: 'Not available yet.' },
];

const hoursBody =
  'Weekly office hours with the design system team. Get help with implementation, discuss best practices, and share feedback. It’s a virtual meeting; we send the link on request.';
</script>
