// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Change this to your real domain before you deploy.
// It is used for the sitemap, canonical links and social previews.
export default defineConfig({
  site: 'https://chotenlabs.com',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
