import { defineConfig } from 'astro/config';

const pagesOrigin = process.env.PAGES_SITE ? new URL(process.env.PAGES_SITE) : undefined;
if (pagesOrigin?.hostname === 'quantum.codapus.studio') pagesOrigin.protocol = 'https:';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  site: pagesOrigin?.origin,
  base: process.env.PAGES_BASE || '/',
});
