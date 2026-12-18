import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { projectId, dataset } from './project.js';
import { event } from './schemas/event.js';
import { person } from './schemas/person.js';
import { richText } from './schemas/richText.js';
import { role } from './schemas/role.js';
import { pageTypes } from './schemas/pages.js';
import { customPage, blockTypes } from './schemas/customPage.js';
import { PAGES } from './content/spec.js';
import { LAYOUTS } from './content/layouts.js';
import { COPYABLE, isOriginal } from './content/copies.js';

// The site's own pages cannot be deleted or created from scratch. All but Site settings can be
// duplicated, and a copy can be deleted like any other page.
const single = new Set(PAGES.map((p) => p.type));

export default defineConfig({
  name: 'default',
  title: 'Future Inventions',
  projectId,
  dataset,
  // Keep the Studio to writing and publishing: extra tools are switched off.
  // This tidies the screens only; it does not limit what a person's role allows.
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
  scheduledPublishing: { enabled: false },
  tasks: { enabled: false },
  announcements: { enabled: false },
  schema: {
    types: [event, person, role, richText, ...pageTypes, customPage, ...blockTypes],
    // New pages can start blank or from one of the starter layouts.
    templates: (all) => [
      ...all.filter((t) => !single.has(t.schemaType)).map((t) => (t.id === 'customPage' ? { ...t, title: 'Blank page' } : t)),
      ...LAYOUTS.map((l) => ({ ...l, schemaType: 'customPage' })),
    ],
  },
  document: {
    comments: { enabled: false },
    actions: (all, { schemaType, documentId }) => {
      if (!single.has(schemaType)) return all;
      const copyable = COPYABLE.includes(schemaType);
      if (copyable && documentId && !isOriginal(documentId, schemaType)) return all;
      const allowed = ['publish', 'discardChanges', 'restore', ...(copyable ? ['duplicate'] : [])];
      return all.filter((a) => allowed.includes(a.action));
    },
  },
  plugins: [
    structureTool({
      structure: (S) => {
        const page = (p) => S.listItem().title(p.title).id(p.type).child(S.document().schemaType(p.type).documentId(p.type).title(p.title));
        return S.list().title('Website').items([
          S.listItem().title('Events').child(
            S.documentTypeList('event').title('Events, newest first').defaultOrdering([{ field: 'date', direction: 'desc' }])),
          S.listItem().title('Team').child(
            S.documentTypeList('person').title('Team').defaultOrdering([{ field: 'order', direction: 'asc' }])),
          S.listItem().title('Hiring roles').child(S.documentTypeList('role').title('Hiring roles')),
          S.divider(),
          S.listItem().title('Pages').child(S.list().title('Pages').items(PAGES.filter((p) => p.type !== 'siteSettings').map(page))),
          S.listItem().title('Copies of pages').child(S.documentList().title('Copies of pages').apiVersion('2025-02-19')
            .filter('_type in $types && !(_id in $originals)')
            .params({ types: COPYABLE, originals: [...COPYABLE, ...COPYABLE.map((t) => 'drafts.' + t)] })
            .initialValueTemplates([])),
          S.listItem().title('New pages').child(S.documentTypeList('customPage').title('New pages')
            .initialValueTemplates([...LAYOUTS.map((l) => l.id), 'customPage'].map((id) => S.initialValueTemplateItem(id)))),
          S.divider(),
          page(PAGES.find((p) => p.type === 'siteSettings')),
        ]);
      },
    }),
  ],
});
