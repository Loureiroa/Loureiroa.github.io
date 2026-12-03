// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH can be overridden per host (see README).
// GitHub Pages with a repository named <user>.github.io serves from the root,
// so the base is "/". For a project repository, set BASE_PATH=/<repository>.
// Empty values count as unset: the Pages workflow passes an empty base path
// for a <user>.github.io repository.
const site = process.env.SITE_URL || 'https://loureiroa.github.io';
const base = process.env.BASE_PATH || '/';

/** Latin-subset woff2 file from a Fontsource package. */
const fontFile = (/** @type {string} */ family, /** @type {number} */ weight) =>
  `./node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff2`;

export default defineConfig({
  site,
  base,
  integrations: [
    icon(),
    sitemap({
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en-GB' } },
    }),
  ],
  build: {
    // The whole stylesheet is small; inlining it removes a render-blocking request.
    inlineStylesheets: 'always',
  },
  // Self-hosted fonts (SIL Open Font License), Latin subset only: Portuguese and
  // English need nothing else. Astro generates @font-face, preload links and
  // metric-matched fallbacks to avoid layout shift while the fonts load.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-plex-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      display: 'swap',
      options: {
        variants: [
          { weight: 400, style: 'normal', src: [fontFile('ibm-plex-sans', 400)] },
          { weight: 600, style: 'normal', src: [fontFile('ibm-plex-sans', 600)] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-plex-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      display: 'swap',
      options: {
        variants: [
          { weight: 400, style: 'normal', src: [fontFile('ibm-plex-mono', 400)] },
          { weight: 500, style: 'normal', src: [fontFile('ibm-plex-mono', 500)] },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
