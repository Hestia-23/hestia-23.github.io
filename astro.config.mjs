// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://hestia-23.github.io',
  // Astro 7 changed the default to 'jsx', which strips whitespace between
  // elements on separate lines (e.g. footer "GitHub Built with Astro" became
  // "GitHubBuilt with Astro", icon rows lost their gaps). Keep the 6.x behavior.
  compressHTML: true,
  vite: {
    server: {
      watch: {
        usePolling: true,
        interval: 150,
      },
    },
  },
});
