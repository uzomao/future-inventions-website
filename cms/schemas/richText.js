import { defineType, defineArrayMember } from 'sanity';

export const richText = defineType({
  name: 'richText',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({ type: 'block' }),
    defineArrayMember({ type: 'image', fields: [{ name: 'alt', title: 'Image description', type: 'string' }] }),
  ],
});
