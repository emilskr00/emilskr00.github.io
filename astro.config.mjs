// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from https://emilskr00.github.io/ as a GitHub "user site".
// That needs a GitHub repository named exactly `emilskr00.github.io`.
// If you use a different repo name (e.g. `portfolio`), also set:  base: '/portfolio'
export default defineConfig({
  site: 'https://emilskr00.github.io',
});
