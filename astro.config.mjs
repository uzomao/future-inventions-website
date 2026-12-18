import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

// Pack this library and its parser into the server code. Left separate, loading fails on servers where
// older-style code may not load newer-style modules. Only for the build: "npm run dev" cannot pack them.
const packParser = {
  name: 'pack-parser',
  hooks: {
    'astro:config:setup': ({ command, updateConfig }) => {
      const noExternal = ['sanitize-html', 'htmlparser2', 'domhandler', 'domutils', 'dom-serializer', 'domelementtype', 'entities'];
      if (command === 'build') updateConfig({ vite: { ssr: { noExternal } } });
    },
  },
};

export default defineConfig({
  // Pages are put together when visited and then saved by Netlify, so publishing needs no deploy.
  output: 'server',
  integrations: [packParser],
  // devFeatures off: "npm run dev" stays plain Astro, without the preview password.
  adapter: netlify({ devFeatures: false }),
});
