import { defineConfig } from 'astro/config';

// Demo de portfolio: noindex, sem sitemap. Tudo auto-hospedado (CSP 'self').
export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  vite: {
    // legalComments: 'inline' mantem os avisos de copyright (GSAP, Three.js) no JS minificado
    build: { assetsInlineLimit: 0, rolldownOptions: { output: { comments: { legal: true } } } },
    esbuild: { legalComments: 'inline' },
    worker: { format: 'es' },
  },
});
