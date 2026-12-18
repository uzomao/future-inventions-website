import { defineType, defineField, defineArrayMember } from 'sanity';
import { PAGES } from '../content/spec.js';
import { TAKEN } from '../content/blocks.js';
import { COPYABLE, isOriginal } from '../content/copies.js';

const highlight = 'Put *stars* around the words to highlight.';

export function field(f) {
  const common = { name: f.name, title: f.title, hidden: f.hidden, description: f.help || (f.type === 'heading' ? highlight : undefined) };
  if (f.type === 'text') return defineField({ ...common, type: 'text', rows: 3 });
  if (f.type === 'heading') return defineField({ ...common, type: 'string' });
  if (f.type === 'rich') return defineField({ ...common, type: 'richText' });
  if (f.type === 'image') return defineField({ ...common, type: 'image', fields: [{ name: 'alt', title: 'Image description', type: 'string' }] });
  if (f.type === 'list') {
    const names = f.of.map((x) => x.name);
    return defineField({
      ...common, type: 'array', description: f.fixed ? 'Keep these in order: ' + f.fixed : undefined,
      of: [defineArrayMember({
        type: 'object', name: 'item', fields: f.of.map(field),
        preview: {
          select: { title: names.includes('title') ? 'title' : names[0], ...(names.includes('image') && { media: 'image', alt: 'image.alt' }) },
          prepare: ({ title, media, alt }) => ({ title: typeof title === 'string' ? title : alt || f.title, media }),
        },
      })],
    });
  }
  if (f.type === 'choice') return defineField({ ...common, type: 'string', options: { list: f.options, layout: 'radio', direction: 'horizontal' }, initialValue: f.options[0] });
  if (f.link) return defineField({ ...common, type: 'string', validation: (r) => r.regex(/^(https?:\/\/|mailto:|\/(?!\/))/, { name: 'link' }).error('Start with https://, mailto: or /') });
  return defineField({ ...common, type: f.type });
}

// Extra settings that only a copy of a page shows.
function copyFields(type) {
  const hidden = ({ document }) => isOriginal(document?._id, type);
  return [
    defineField({ name: 'title', title: 'Page name', type: 'string', hidden, validation: (r) => r.custom((value, { document }) => isOriginal(document?._id, type) || !!value || 'Give this copy a name.') }),
    defineField({
      name: 'slug', title: 'Web address', type: 'slug', hidden, options: { source: 'title', maxLength: 60 },
      description: 'Press Generate. Once the page is published, leave this alone so shared links keep working.',
      validation: (r) => r.custom(async (slug, { document, getClient }) => {
        if (isOriginal(document?._id, type)) return true;
        const s = slug?.current || '';
        if (!s) return 'Give this copy a web address: press Generate.';
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) return 'Use small letters, numbers and hyphens only.';
        if (TAKEN.includes(s)) return 'The site already uses this address.';
        const id = document._id.replace(/^drafts\./, '');
        const others = await getClient({ apiVersion: '2025-02-19' }).fetch(
          'count(*[slug.current == $s && (_type == "customPage" || _type in $types) && !(_id in [$id, "drafts." + $id])])',
          { s, id, types: COPYABLE }, { perspective: 'raw' });
        return others ? 'Another page already uses this address.' : true;
      }),
    }),
    defineField({ name: 'menu', title: 'Link to this page from', type: 'string', hidden, initialValue: 'none', options: { layout: 'radio', list: [{ title: 'Nowhere (share the link)', value: 'none' }, { title: 'The footer', value: 'footer' }, { title: 'The top menu and footer', value: 'top' }] } }),
  ];
}

export const pageTypes = PAGES.map((p) => defineType({
  name: p.type, title: p.title, type: 'document',
  fields: [...(COPYABLE.includes(p.type) ? copyFields(p.type) : []), ...p.fields.map(field)],
  preview: {
    select: { id: '_id', title: 'title', slug: 'slug.current' },
    prepare: ({ id, title, slug }) => (isOriginal(id, p.type) ? { title: p.title }
      : { title: title || `Copy of ${p.title}`, subtitle: slug ? `/${slug}/ · copy of ${p.title}` : `Copy of ${p.title}, needs a web address` }),
  },
}));
