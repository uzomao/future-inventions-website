import { defineType, defineField, defineArrayMember } from 'sanity';
import { PAGES } from '../content/spec.js';

const highlight = 'Put *stars* around the words to highlight.';

export function field(f) {
  const common = { name: f.name, title: f.title, description: f.help || (f.type === 'heading' ? highlight : undefined) };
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

export const pageTypes = PAGES.map((p) => defineType({
  name: p.type, title: p.title, type: 'document',
  fields: p.fields.map(field),
  preview: { prepare: () => ({ title: p.title }) },
}));
