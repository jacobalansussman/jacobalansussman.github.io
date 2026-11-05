// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // GitHub Pages user site: served from the domain root, so no `base` is needed.
  site: 'https://jacobalansussman.github.io',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Keep the 404 page out of the sitemap.
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    shikiConfig: {
      // Token colours come from CSS variables (--astro-code-*) defined in src/styles/global.css,
      // mapped to the site's own ink, muted and accent colours, so code follows the light/dark
      // theme and every token meets WCAG AA contrast on the code background.
      theme: 'css-variables',
      wrap: false,
    },
  },
});
