::: hero
eyebrow: Foundations
title: Accessibility
description: Guidelines and best practices for creating accessible, inclusive experiences that work for everyone.
spot: foundations/accessibility
badges: WCAG 2.2 AA, Section 508
reading-time: auto
:::

## What are you doing?

Pick your part. The checklist after it is the same for everyone.

::: tabs What are you doing?
### Designing {pen-tool}
1. Contrast: Text at least 4.5:1, or 3:1 for large text. Icons, focus indicators and control borders at least 3:1. See [color contrast](/guidelines/color-contrast), or [check a pair](app:/tools/color-contrast).
2. Not color alone: Pair color with text, icons or patterns for status, errors and chart series. See [colors](/colors).
3. Focus: Design a visible focus state for every interactive element. See [focus](/guidelines/focus).
4. Target size: At least 24 by 24 CSS pixels, and larger for primary actions on touch screens.
5. Text: Use real text, not images of text. Support resizing and reflow. See [text in graphics](/guidelines/text-graphics).
6. Motion and flashing: Avoid flashing content and respect the reduced-motion setting. See [flashing](/guidelines/flashing) and [multimedia and animation](/guidelines/multimedia-animation).
7. Forms: Every field needs a visible label. Explain errors next to the field and say how to fix them. Don't ask for the same thing twice.
8. Time limits: Warn before a session times out and let people extend it. See [time limits](/guidelines/time).
9. Content: Plain language, headings that describe the content, and links that make sense on their own. See [voice and tone](/voice-and-tone).

### Building {code-xml}
1. Use the components: They have keyboard support, focus management and accessible names. Changing their markup can break that. See [components](/components).
2. Semantic HTML first: A `<button>` is accessible by default; a clickable `<div>` is not. Use ARIA only when HTML can't express what you need.[^apg]
3. Structure: One `h1` per page, headings in order, landmarks (`header`, `nav`, `main`, `footer`), lists for lists and tables for data.
4. Keyboard: Every action works with a keyboard alone, in a logical order, with no traps. See [keyboard and gestures](/guidelines/keyboard-gestures).
5. Dynamic content: Announce updates, such as form errors, search results and saved changes, with a live region. Move focus deliberately when dialogs open and close.
6. Images: Alt text that conveys purpose, and an empty `alt` for decoration. The [alt text generator](app:/tools/alt-text-generator) can help draft it; always review the result.
7. Media: Captions for video, transcripts for audio, and audio description where visual information isn't spoken.

### Testing {scan-search}
1. Keyboard: Go through every task without a mouse. Focus is always visible, and nothing traps it.
2. Zoom and reflow: Zoom to 200% and 400%, and narrow the window to 320 pixels wide.
3. Display settings: Try high-contrast modes and reduced motion.
4. Screen readers: JAWS and NVDA with Chrome or Edge on Windows, VoiceOver with Safari on macOS and iOS, and TalkBack with Chrome on Android.
5. Video and animation: Check them with the [photosensitivity tool](app:/tools/photosensitivity).
6. Results: Record them and track issues until they're fixed.
:::

::: checklist Before you ship
- [ ] Every page has one `h1`, a meaningful title and headings in order
- [ ] Everything works with a keyboard, with visible focus and no traps
- [ ] Text and interactive elements meet contrast requirements
- [ ] Images have appropriate alt text; decorative images have empty alt
- [ ] Form fields have visible labels; errors are described in text
- [ ] Content reflows at 320 pixels wide and zooms to 400% without loss
- [ ] Video has captions; audio has transcripts
- [ ] Nothing flashes more than three times per second
- [ ] Tested with a screen reader on desktop and one on mobile
- [ ] People with disabilities took part in usability testing
:::

## Why it matters

::: stat 1 in 4 | US adults report a disability[^cdc]
Almost everyone has a limitation at some point: a broken arm, bright sunlight on a screen, a noisy room. Accessible products work for all of them. It's cheapest when built in from the start.
:::

## The four principles

WCAG is built on these four.[^wcag] Content must be all of them.

::: cards art
### Perceivable {eye}
People can see or hear it in some form.
- Text alternatives for images
- Captions and transcripts
- Sufficient contrast
- Reflows at 400% zoom

### Operable {keyboard}
People can use it with the input they have.
- Everything works by keyboard
- Visible focus, enough time
- No flashing
- Targets big enough to hit

### Understandable {message-square-text}
People can understand content and how it behaves.
- Plain language
- Consistent navigation
- Clear labels and error messages
- No unexpected changes

### Robust {blocks}
It works with assistive technology, now and later.
- Valid, semantic HTML
- Correct names, roles and states for custom controls
:::

## Good to know

::: faq
### What does the law require? {Law}
**Section 508** requires federal agencies to make the technology they develop, buy, maintain or use accessible to the public and to staff.[^s508] The **21st Century IDEA** requires accessible websites and digital services.[^idea] Agency policy may add more, such as an accessibility conformance report (ACR) for products you buy, so ask your Section 508 program manager.

### Which version of WCAG do we follow? {Standard}
WCAG 2.2, Level AA.[^wcag] It also satisfies the 2.0 AA criteria that Section 508 references.

### When should I use ARIA? {Building}
Only when HTML can't express what you need. Then follow the ARIA Authoring Practices.[^apg]
:::

## How to test

No single test is enough. Combine all five, and treat a barrier that blocks a task as a release blocker.

::: cards 3
### Automated checks {scan-search}
In development and continuous integration. Fast, but they find only some kinds of problems.

### Manual checks {keyboard}
Keyboard only, zoom to 200% and 400%, reflow at 320 pixels, high contrast, reduced motion.

### Screen readers {message-square-text}
JAWS and NVDA on Windows, VoiceOver on macOS and iOS, TalkBack on Android.

### Photosensitivity {zap}
For video and animation, with the photosensitivity tool.

### People with disabilities {users}
Conformance doesn't guarantee usability. Include them in every round of testing. See [recruiting users](app:/hcd/recruiting-users).
:::

## Sources

::: related aside
- [Color contrast](/guidelines/color-contrast) {guidelines/color-contrast}: Text people can read, in both themes.
- [Keyboard and gestures](/guidelines/keyboard-gestures) {guidelines/keyboard-gestures}: Every action, without a mouse.
- [Focus](/guidelines/focus) {guidelines/focus}: Show where the keyboard is.
- [HCD principles](app:/hcd/principles) {research/hcd-principles}: Start from people's needs.
- [Research methods](app:/hcd/research-methods) {research/research-methods}: Learn from the people you serve.
:::

[^wcag]: W3C, Web Content Accessibility Guidelines (WCAG) 2.2.
  https://www.w3.org/TR/WCAG22/
  {accessed 2026-12-29}
[^s508]: U.S. Access Board, Revised 508 Standards.
  https://www.access-board.gov/ict/
  {accessed 2026-12-29}
[^idea]: Digital.gov, Requirements for delivering a digital-first public experience.
  https://digital.gov/resources/delivering-digital-first-public-experience
  {accessed 2026-12-29}
[^cdc]: Centers for Disease Control and Prevention, Disability Impacts All of Us.
  https://www.cdc.gov/disability-and-health/articles-documents/disability-impacts-all-of-us-infographic.html
  {accessed 2026-12-29}
[^apg]: W3C Web Accessibility Initiative, ARIA Authoring Practices Guide.
  https://www.w3.org/WAI/ARIA/apg/
  {accessed 2026-12-29}
