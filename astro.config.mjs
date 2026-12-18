import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

// Pack every library into the server code when building. Netlify only receives the files it can trace,
// and it misses ones that older-style libraries load, so pages crash there though they work on a laptop.
// Only for the build: "npm run dev" cannot pack them.
const packAll = {
  name: 'pack-all',
  hooks: {
    'astro:config:setup': ({ command, updateConfig }) => {
      if (command === 'build') updateConfig({ vite: { ssr: { noExternal: true } } });
    },
  },
};

export default defineConfig({
  // Pages are put together when visited and then saved by Netlify, so publishing needs no deploy.
  output: 'server',
  integrations: [packAll],
  // devFeatures off: "npm run dev" stays plain Astro, without the preview password.
  adapter: netlify({ devFeatures: false }),
});
