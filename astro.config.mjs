import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  site: process.env.PAGES_SITE || undefined,
  base: process.env.PAGES_BASE || '/',
});
