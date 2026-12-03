import { defineCliConfig } from 'sanity/cli';
import { projectId, dataset } from './project.js';

export default defineCliConfig({
  api: { projectId, dataset },
  // Where `npm run deploy` puts the Studio: https://future-inventions.sanity.studio
  studioHost: 'future-inventions',
  deployment: { appId: 'ziwt96uwnx1mtjou6bxpk4f1' },
});
