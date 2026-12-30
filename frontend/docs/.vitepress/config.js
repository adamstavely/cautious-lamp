import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import codeTheme from './design-blocks/code-theme.js'
import { designBlocks } from './design-blocks/plugin.js'
import { pagesFrom } from './design-blocks/pages.js'
import glossary from './glossary.js'

const base = '/guidelines/'
// The app that app:/ links open: the same address when deployed, its own port in development
const appUrl = process.env.DOCS_APP_URL ?? (process.argv.includes('dev') ? 'http://localhost:5174' : '')
const docsDir = fileURLToPath(new URL('..', import.meta.url))

// The pages' illustrations live in the app's public/svgs, which the app serves too
const sharedSvgs = fileURLToPath(new URL('../../public/svgs/', import.meta.url))

export default defineConfig({
  title: 'Design System Guidelines',
  description: 'Design guidelines, best practices, and usage documentation',
  base,

  // Markdown blocks (::: hero, ::: do, ```tokens…): see design-blocks/plugin.js
  markdown: {
    theme: codeTheme,
    config: (md) => {
      md.use(designBlocks, {
        base,
        appUrl,
        glossary,
        resolvePage: pagesFrom(docsDir, { base }),
      })
    },
  },

  // The folder's own README is for contributors, not a page of the site
  srcExclude: ['README.md'],
  
  // Server configuration
  server: {
    port: 5175,
    host: 'localhost'
  },
  
  // Vite configuration
  vite: {
    resolve: {
      // Pages reference them as /svgs/..., so they build as hashed assets under the site's base
      alias: [{ find: /^\/svgs\//, replacement: sharedSvgs }]
    },
    assetsInclude: ['**/*.svg'],
    optimizeDeps: {
      exclude: ['**/*.svg']
    },
    server: {
      fs: {
        allow: ['..']
      }
    }
  },
  
  themeConfig: {
    // For DocBreadcrumbs and DocFeedback
    appUrl,
    editUrl: 'https://github.com/adamstavely/cautious-lamp/edit/main/frontend/docs/',
    docFooter: { prev: '<span aria-hidden="true">←</span> Previous', next: 'Next <span aria-hidden="true">→</span>' },

    // Disable VitePress default appearance toggle - we'll handle it ourselves
    appearance: false,
    
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Colors', link: '/colors' },
      { text: 'Typography', link: '/typography' },
      { text: 'Components', link: '/components' },
      { text: 'Spacing', link: '/spacing' },
      { text: 'Patterns', link: '/patterns' }
    ],
    
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Design Principles', link: '/principles' }
        ]
      },
      {
        text: 'Foundations',
        items: [
          { text: 'Colors', link: '/colors' },
          { text: 'Typography', link: '/typography' },
          { text: 'Spacing', link: '/spacing' },
          { text: 'Shadows', link: '/shadows' },
          { text: 'Accessibility', link: '/accessibility' }
        ]
      },
      {
        text: 'Components',
        items: [
          { text: 'Overview', link: '/components' },
          { text: 'Buttons', link: '/components/buttons' },
          { text: 'Forms', link: '/components/forms' },
          { text: 'Cards', link: '/components/cards' }
        ]
      },
      {
        text: 'Artificial Intelligence',
        items: [
          { text: 'Agent Roles Mental Models', link: '/ai/agent-roles-mental-models' },
          { text: 'Content Microcopy', link: '/ai/content-microcopy' },
          { text: 'Designing for Agentic Experiences', link: '/ai/designing-for-agentic-experiences' },
          { text: 'Designing for Generative AI', link: '/ai/designing-for-generative-ai' },
          { text: 'Designing for MCP UI', link: '/ai/designing-for-mcp-ui' },
          { text: 'Fallback Error States', link: '/ai/fallback-error-states' },
          { text: 'Feedback Observability', link: '/ai/feedback-observability' },
          { text: 'Human Machine Teaming', link: '/ai/human-machine-teaming' },
          { text: 'Identity Persona', link: '/ai/identity-persona' },
          { text: 'Memory Personalization', link: '/ai/memory-personalization' },
          { text: 'Safe Exploration', link: '/ai/safe-exploration' }
        ]
      },
      {
        text: 'Patterns',
        items: [
          { text: 'Layout Patterns', link: '/patterns' },
          { text: 'Navigation', link: '/patterns/navigation' },
          { text: 'Data Display', link: '/patterns/data-display' },
          { text: 'Agent-Oriented Onboarding', link: '/patterns/agent-oriented-onboarding' },
          { text: 'AI Disengagement Timeout Error', link: '/patterns/ai-disengagement-timeout-error' },
          { text: 'AI Thinking States', link: '/patterns/ai-thinking-states' },
          { text: 'Data Visualization', link: '/patterns/data-visualization' },
          { text: 'Empty Loading States', link: '/patterns/empty-loading-states' },
          { text: 'Error Handling', link: '/patterns/error-handling' },
          { text: 'Multi-Agent Orchestration', link: '/patterns/multi-agent-orchestration' },
          { text: 'New Features Experiences', link: '/patterns/new-features-experiences' }
        ]
      },
      {
        text: 'Guidelines',
        items: [
          { text: 'Voice and tone', link: '/voice-and-tone' },
          { text: 'Terminal UI', link: '/tui-guidance' },
          { text: 'Color Contrast', link: '/guidelines/color-contrast' },
          { text: 'Content Organization Navigation', link: '/guidelines/content-organization-navigation' },
          { text: 'CSS Grid Layout', link: '/guidelines/css-grid-layout' },
          { text: 'Flashing', link: '/guidelines/flashing' },
          { text: 'Focus', link: '/guidelines/focus' },
          { text: 'Iconography', link: '/guidelines/iconography' },
          { text: 'Information Architecture', link: '/guidelines/information-architecture' },
          { text: 'Keyboard Gestures', link: '/guidelines/keyboard-gestures' },
          { text: 'Metadata SEO', link: '/guidelines/metadata-seo' },
          { text: 'Multimedia Animation', link: '/guidelines/multimedia-animation' },
          { text: 'Text Graphics', link: '/guidelines/text-graphics' },
          { text: 'Time', link: '/guidelines/time' },
          { text: 'Typography', link: '/guidelines/typography' }
        ]
      },
      {
        text: 'Tools',
        items: [
          {
            text: 'References',
            items: [
              { text: 'JAWS Commands', link: '/tools/references/jaws-commands' },
              { text: 'Penpot for Beginners', link: '/tools/references/penpot-for-beginners' },
              { text: 'Units of Measure', link: '/tools/references/units-of-measure' }
            ]
          }
        ]
      }
    ],
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/adamstavely/cautious-lamp' }
    ],
    
    footer: {
      message: 'Design System Guidelines',
      copyright: 'Copyright © 2024'
    },
    
    search: {
      provider: 'local'
    }
  },
  
  // Inject script immediately to hide sidebar/nav before Vue renders and sync dark mode
  head: [
    ['script', {}, `
      (function() {
        // Sync dark mode immediately and continuously
        let lastDarkMode = null;
        const syncDarkMode = () => {
          try {
            let isDark = false;
            try {
              if (window.parent !== window.self) {
                isDark = window.parent.document.documentElement.classList.contains('dark');
              }
            } catch (e) {
              // Cross-origin or other error, fall back to localStorage
            }
            
            if (!isDark) {
              const saved = localStorage.getItem('darkMode');
              if (saved !== null) {
                isDark = saved === 'true';
              } else {
                isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
              }
            }
            
            // Only update if changed to avoid flicker
            if (lastDarkMode !== isDark) {
              lastDarkMode = isDark;
              if (isDark) {
                document.documentElement.classList.add('dark');
              } else {
                document.documentElement.classList.remove('dark');
              }
            }
          } catch (e) {
            console.error('Error syncing dark mode:', e);
          }
        };
        
        // Run immediately
        syncDarkMode();
        
        // Also run on DOM ready
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', syncDarkMode);
        } else {
          syncDarkMode();
        }
        
        // Poll continuously for changes (every 200ms)
        setInterval(syncDarkMode, 200);
        
        // Listen for postMessage from parent window
        window.addEventListener('message', (event) => {
          if (event.data && event.data.type === 'darkModeChange') {
            syncDarkMode();
          }
        });
        
        // Listen for localStorage changes
        window.addEventListener('storage', (e) => {
          if (e.key === 'darkMode') {
            syncDarkMode();
          }
        });
        
        const isEmbedded = () => {
          const params = new URLSearchParams(window.location.search);
          if (params.get('embedded') === 'true') return true;
          try {
            return window.self !== window.top;
          } catch(e) {
            return true;
          }
        };
        
        if (isEmbedded()) {
          // Set attribute immediately
          if (document.body) {
            document.body.setAttribute('data-embedded', 'true');
          }
          
          // Inject CSS immediately
          const style = document.createElement('style');
          style.id = 'embedded-hide-styles';
          style.textContent = \`
            .VPSidebar,
            .VPNav,
            aside.VPSidebar,
            nav.VPNav,
            [class*="VPSidebar"],
            [class*="VPNav"],
            aside[class*="sidebar"],
            nav[class*="sidebar"],
            .sidebar,
            .nav {
              display: none !important;
              visibility: hidden !important;
              width: 0 !important;
              height: 0 !important;
              opacity: 0 !important;
              position: absolute !important;
              left: -9999px !important;
              overflow: hidden !important;
            }
            .VPContent,
            .VPDoc,
            main,
            .content {
              padding-left: 0 !important;
              margin-left: 0 !important;
              max-width: 100% !important;
              width: 100% !important;
            }
            body[data-embedded="true"] .VPSidebar,
            body[data-embedded="true"] .VPNav,
            body[data-embedded="true"] aside,
            body[data-embedded="true"] nav[class*="VP"] {
              display: none !important;
            }
          \`;
          document.head.appendChild(style);
          
          // Hide elements function
          const hideElements = () => {
            const selectors = [
              '.VPSidebar',
              '.VPNav',
              'aside.VPSidebar',
              'nav.VPNav',
              '[class*="VPSidebar"]',
              '[class*="VPNav"]',
              'aside[class*="sidebar"]',
              'nav[class*="sidebar"]',
              '.sidebar',
              '.nav'
            ];
            
            selectors.forEach(sel => {
              document.querySelectorAll(sel).forEach(el => {
                el.style.cssText = 'display: none !important; visibility: hidden !important; width: 0 !important; height: 0 !important; opacity: 0 !important; position: absolute !important; left: -9999px !important;';
              });
            });
            
            document.querySelectorAll('.VPContent, .VPDoc, main').forEach(el => {
              el.style.cssText += 'padding-left: 0 !important; margin-left: 0 !important; max-width: 100% !important;';
            });
          };
          
          // Run immediately and repeatedly
          if (document.body) {
            hideElements();
          }
          
          document.addEventListener('DOMContentLoaded', () => {
            document.body.setAttribute('data-embedded', 'true');
            hideElements();
            setInterval(hideElements, 50);
            
            const observer = new MutationObserver(hideElements);
            observer.observe(document.body, { childList: true, subtree: true });
          });
          
          // Also run before DOM ready
          const checkInterval = setInterval(() => {
            if (document.body) {
              document.body.setAttribute('data-embedded', 'true');
              hideElements();
              clearInterval(checkInterval);
            }
          }, 10);
        }
      })();
    `]
  ]
})
