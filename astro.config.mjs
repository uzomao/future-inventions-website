import { defineConfig } from 'astro/config';

// While developing, Astro remembers which addresses exist until a file changes. Pages, events and roles
// are added in Sanity, so forget that list on every page view and a newly published one shows on refresh.
const freshFromSanity = {
  name: 'fresh-from-sanity',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, res, next) => {
        if (req.headers.accept?.includes('text/html')) {
          for (const [name, env] of Object.entries(server.environments)) {
            if (name !== 'client') env.hot.send('astro:content-changed', {});
          }
        }
        next();
      });
    },
  },
};

export default defineConfig({
  // Pages are built as folders (/lab/index.html), which Netlify serves at /lab.
  output: 'static',
  integrations: [freshFromSanity],
});
