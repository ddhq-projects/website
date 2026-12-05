// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: "https://ddhq.site",
  integrations: [sitemap()],
  redirects: {
    // Kept as a static redirect: the FOSS content now lives on /about/.
    "/open-source/": "/about/#foss-centric",
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
