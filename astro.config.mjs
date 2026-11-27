import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// All pages are prerendered HTML. Only /api/demo runs on demand (prerender = false).
export default defineConfig({
  output: 'static',
  adapter: vercel(),
  build: {
    inlineStylesheets: 'never',
  },
});