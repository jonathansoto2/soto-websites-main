import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sotowebsites.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({ filter: (page) => new URL(page).pathname !== '/blog/' }),
  ],
  vite: { plugins: [tailwindcss()] },
  output: 'static',
});
