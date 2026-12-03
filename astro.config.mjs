import { defineConfig } from 'astro/config';

export default defineConfig({
  // Pages are built as folders (/lab/index.html), which Netlify serves at /lab.
  output: 'static',
});
