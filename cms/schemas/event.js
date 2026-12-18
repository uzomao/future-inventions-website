import { defineType, defineField } from 'sanity';

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug', title: 'Web address', type: 'slug', options: { source: 'title', maxLength: 96 },
      description: 'Press Generate. Once the event is published, leave this alone so shared links keep working.',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'date', title: 'Date and start time', type: 'datetime', validation: (r) => r.required() }),
    defineField({ name: 'venue', title: 'Venue', type: 'string', description: 'Name and address. Write Virtual for online events.' }),
    defineField({ name: 'city', title: 'City', type: 'string', options: { list: ['London', 'Abuja', 'Online'], layout: 'radio' }, description: 'Used by the filters on the Events page.' }),
    defineField({ name: 'image', title: 'Poster or photo', type: 'image', validation: (r) => r.required() }),
    defineField({ name: 'imageAlt', title: 'Image description', type: 'string', description: 'For people who cannot see the image.' }),
    defineField({ name: 'booking', title: 'Booking link', type: 'url', description: 'For example the Eventbrite page.' }),
    defineField({ name: 'body', title: 'Description', type: 'richText' }),
    defineField({ name: 'hidden', title: 'Hide from the website', type: 'boolean', initialValue: false }),
  ],
  preview: {
    select: { title: 'title', date: 'date', media: 'image', hidden: 'hidden' },
    prepare: ({ title, date, media, hidden }) => ({ title, media, subtitle: [date && date.slice(0, 10), hidden && 'hidden'].filter(Boolean).join(' · ') }),
  },
});
