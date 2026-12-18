import { defineType, defineField, defineArrayMember } from 'sanity';
import { BLOCKS, TAKEN } from '../content/blocks.js';
import { field } from './pages.js';
import { promptsLeft } from '../content/layouts.js';

export const blockTypes = BLOCKS.map((b) => defineType({
  name: b.type, title: b.title, type: 'object',
  fields: b.fields.map(field),
  preview: {
    select: { heading: 'heading', title: 'title' },
    prepare: ({ heading, title }) => ({ title: (heading || title || b.title).replace(/\*/g, ''), subtitle: b.title }),
  },
}));

export const customPage = defineType({
  name: 'customPage', title: 'New page', type: 'document',
  validation: (r) => r.custom((doc) => {
    const left = promptsLeft(doc);
    return left.length ? `Replace or delete the ${left.length} remaining [Write: …] prompt${left.length > 1 ? 's' : ''}. Next: ${left[0]}` : true;
  }),
  fields: [
    defineField({ name: 'title', title: 'Page name', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug', title: 'Web address', type: 'slug', options: { source: 'title', maxLength: 60 },
      description: 'Press Generate. Once the page is published, leave this alone so shared links keep working.',
      validation: (r) => r.required().custom((slug) => {
        const s = slug?.current || '';
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) return 'Use small letters, numbers and hyphens only.';
        return TAKEN.includes(s) ? 'The site already uses this address.' : true;
      }),
    }),
    defineField({ name: 'menu', title: 'Link to this page from', type: 'string', initialValue: 'none', options: { layout: 'radio', list: [{ title: 'Nowhere (share the link)', value: 'none' }, { title: 'The footer', value: 'footer' }, { title: 'The top menu and footer', value: 'top' }] } }),
    defineField({ name: 'location', title: 'Top: small label', type: 'string' }),
    defineField({ name: 'headline', title: 'Top: headline', type: 'string', description: 'Put *stars* around the words to highlight. Uses the page name if left empty.' }),
    defineField({ name: 'intro', title: 'Top: introduction', type: 'text', rows: 3 }),
    defineField({ name: 'blocks', title: 'Page blocks', type: 'array', description: 'Add blocks and drag them into order.', of: BLOCKS.map((b) => defineArrayMember({ type: b.type })) }),
  ],
  preview: { select: { title: 'title', slug: 'slug.current' }, prepare: ({ title, slug }) => ({ title, subtitle: slug && '/' + slug + '/' }) },
});
