import { defineConfig } from 'astro/config';

// Demo de portfolio: noindex, sem sitemap. Tudo auto-hospedado (CSP 'self').
export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 }, worker: { format: 'es' } },
});
