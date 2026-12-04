// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL: the public URL once deployed (used for canonical + Open Graph URLs).
// BASE_PATH: set to "/<repo>" when deploying to a GitHub Pages project site.
export default defineConfig({
  site: process.env.SITE_URL || 'https://specktreon.github.io',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  devToolbar: { enabled: false },
});
