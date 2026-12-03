import { defineType, defineField } from 'sanity';

const text = (name, title, description) => defineField({ name, title, type: 'string', description });

export const role = defineType({
  name: 'role', title: 'Hiring role', type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Role title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Web address', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (r) => r.required() }),
    text('programme', 'One line about the role'),
    text('type', 'Contract type'), text('dates', 'Dates'), text('place', 'Place'), text('time', 'Time'), text('pay', 'Pay'),
    defineField({ name: 'closes', title: 'Applications close', type: 'datetime', description: 'The role moves to Closed by itself after this.', validation: (r) => r.required() }),
    text('closesText', 'Closing date as written', 'For example 2 December 2026, 10am.'),
    defineField({ name: 'applyUrl', title: 'Application form link', type: 'url' }),
    defineField({ name: 'description', title: 'Full job description link', type: 'url' }),
    defineField({ name: 'body', title: 'About the role', type: 'richText' }),
    defineField({ name: 'howToApply', title: 'How to apply', type: 'richText', description: 'Hidden once the role has closed.' }),
  ],
  preview: { select: { title: 'title', closes: 'closes' }, prepare: ({ title, closes }) => ({ title, subtitle: closes && 'Closes ' + closes.slice(0, 10) }) },
});
