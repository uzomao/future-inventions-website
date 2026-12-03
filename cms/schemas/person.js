import { defineType, defineField } from 'sanity';

export const person = defineType({
  name: 'person',
  title: 'Team member',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', title: 'Role', type: 'string', description: 'For example Creative Lead.' }),
    defineField({ name: 'bio', title: 'Bio', type: 'richText' }),
    defineField({ name: 'website', title: 'Website', type: 'url' }),
    defineField({ name: 'order', title: 'Position on the page', type: 'number', description: '1 shows first, 2 second, and so on.', validation: (r) => r.required().integer().min(1) }),
  ],
  preview: { select: { title: 'name', subtitle: 'role' } },
});
