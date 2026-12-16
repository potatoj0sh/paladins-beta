// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://paladins-beta.potatojosh.workers.dev',
  devToolbar: {
    enabled: false
  },

  adapter: cloudflare(),
  integrations: [sitemap()]
});