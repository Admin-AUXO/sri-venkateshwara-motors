import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://tsvmotors.in',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  cacheDir: './.cache/astro',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|card)\//.test(page),
      lastmod: new Date(),
      i18n: { defaultLocale: 'en', locales: { en: 'en-IN', kn: 'kn-IN', ta: 'ta-IN' } }
    })
  ],
  vite: { plugins: [tailwindcss()] }
});
