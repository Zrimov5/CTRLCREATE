// @ts-check
import { defineConfig } from 'astro/config';

/** @type {Record<string, string | undefined>} */
const env = /** @type {any} */ (globalThis).process?.env ?? {};

// Za GitHub Pages (https://zrimov5.github.io/CTRLCREATE/) je base "/CTRLCREATE".
// Za Netlify / Vercel / lokalni predogled nastavi BASE_PATH="/".
const base = env.BASE_PATH ?? '/CTRLCREATE';

export default defineConfig({
  site: env.SITE_URL ?? 'https://zrimov5.github.io',
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
