/**
 * Syntax colors for code blocks, the same as the app's (--app-code-* in
 * src/styles/tokens.css). One theme, because the panel is dark in both light
 * and dark mode. A Shiki theme can't read CSS variables, so the values are repeated.
 */
const text = '#dbe6fa'
const muted = '#9fb4d8'
const tag = '#8fb8ff'
const string = '#a9e3c1'

export default {
  name: 'design-system-code',
  type: 'dark',
  colors: { 'editor.background': '#14233f', 'editor.foreground': text },
  settings: [
    { settings: { foreground: text } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: muted } },
    { scope: ['string', 'constant.numeric', 'constant.language', 'support.constant'], settings: { foreground: string } },
    { scope: ['entity.name.tag', 'support.class.component', 'keyword', 'storage', 'support.type.property-name', 'variable.css'], settings: { foreground: tag } },
  ],
}
