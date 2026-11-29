import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.TRUST_SITE_URL ?? 'https://tsvmotors.in',
  base: process.env.TRUST_BASE_PATH ?? '/',
  srcDir: './trust',
  outDir: './dist-trust',
  trailingSlash: 'always',
  cacheDir: './.cache/astro-trust',
  devToolbar: { enabled: false },
  integrations: [sitemap({ lastmod: new Date(), i18n: { defaultLocale: 'en', locales: { en: 'en-IN', kn: 'kn-IN', ta: 'ta-IN' } } })],
  vite: { plugins: [tailwindcss()], define: { 'import.meta.env.PUBLIC_SITE': JSON.stringify('trust') } }
});
