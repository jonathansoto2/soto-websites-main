import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

const release = JSON.parse(readFileSync(new URL('./src/data/portfolio-release.json', import.meta.url), 'utf8'));
const screenshots = {
  name: 'soto-portfolio-screenshots',
  resolveId(id) {
    if (id === 'virtual:soto-portfolio-screenshots') return '\0' + id;
  },
  load(id) {
    if (id !== '\0virtual:soto-portfolio-screenshots') return;
    const patterns = release.projects
      .map((slug) => `/src/assets/portfolio/${slug}/*.webp`);
    const videos = patterns.map((pattern) => pattern.replace(/\.webp$/, '.mp4'));
    // Restrict source imports so unpublished images cannot become unlinked public URLs.
    return `
      export default import.meta.glob(${JSON.stringify(patterns)}, { eager: true });
      export const videos = import.meta.glob(${JSON.stringify(videos)}, { eager: true, query: '?url', import: 'default' });
    `;
  },
};
export default defineConfig({
  site: 'https://sotowebsites.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => new URL(page).pathname !== '/blog/' })],
  vite: { plugins: [tailwindcss(), screenshots] },
  output: 'static',
});
