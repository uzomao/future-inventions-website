// Turns the current content files into Sanity documents. Used by import.js and check.js.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { markdownToPortableText } from '@portabletext/markdown';
import { PAGES } from '../content/spec.js';
import { defaults, defaultRoles } from '../content/defaults.js';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (file) => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf-8'));
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Keys are numbered, so running the conversion twice gives the same result.
function blocks(markdown) {
  let n = 0;
  return markdownToPortableText(markdown, { keyGenerator: () => 'k' + (n++).toString(36) });
}

function imageFile(src) {
  if (!src) return null;
  const file = path.join(ROOT, 'public', decodeURIComponent(src).replace(/^\//, ''));
  return fs.existsSync(file) ? file : null;
}

export function events() {
  const listed = read('_index/sessions-list.json').sessions;
  return fs.readdirSync(path.join(ROOT, '_sessions')).filter((f) => f.endsWith('.json')).map((f) => {
    const slug = f.slice(0, -5), d = read('_sessions/' + f);
    const venue = /^(venue|-)?$/i.test((d.venue || '').trim()) ? '' : d.venue.trim();
    const where = venue + ' ' + d.title;
    const city = /virtual|online/i.test(where) ? 'Online' : /abuja/i.test(where) ? 'Abuja'
      : /london|ustwo|newspeak|tate|southbank/i.test(where) ? 'London' : undefined;
    const booking = d.booking || (String(d.body).match(/https?:\/\/(?:www\.)?eventbrite\.[a-z.]+\/[^\s)\]]+/) || [])[0];
    return {
      image: imageFile(d.thumbnail),
      doc: {
        _id: 'event-' + slug, _type: 'event',
        title: d.title.replace(/\s+/g, ' ').trim(), slug: { _type: 'slug', current: slug },
        date: new Date(d.date).toISOString(), venue: venue || undefined, city, booking,
        // The descriptions use single line breaks between paragraphs, so give each line its own paragraph.
        body: blocks(String(d.body).replace(/\\\n/g, '\n').replace(/\n+/g, '\n\n')),
        // Events missing from the old list never showed on the site, so they start hidden.
        hidden: !listed.includes(slug),
      },
    };
  });
}

export function team() {
  const people = read('_pages/about.json').body.split(/\n\s*- - -\s*\n/).slice(2);
  return people.map((part, i) => {
    const lines = part.replace(/^\s*The team:\s*/, '').trim().split('\n');
    const name = lines.shift().trim();
    let bio = lines.join('\n').trim();
    const site = bio.match(/\[WEBSITE\]\(([^)\s]+)\)\s*$/i);
    if (site) bio = bio.slice(0, site.index).trim();
    return { doc: { _id: 'person-' + slugify(name), _type: 'person', name, bio: blocks(bio), website: site?.[1], order: i + 1 } };
  });
}

// Upload the original picture where the site uses a smaller copy: Sanity makes its own sizes.
function original(src) {
  const copies = read('src/data/images.json');
  const found = Object.keys(copies).find((k) => copies[k] === src && imageFile(k));
  return imageFile(found || src);
}

function value(field, v) {
  if (field.type === 'rich') return blocks(v || '');
  if (field.type === 'image') {
    const file = v?.src && original(v.src);
    return file ? { _type: 'image', alt: v.alt || undefined, _file: file } : undefined;
  }
  if (field.type === 'list') return (v || []).map((item, n) => ({ _type: 'item', _key: field.name + n, ...fields(field.of, item) }));
  return v;
}
const fields = (list, data) => Object.fromEntries(list.map((f) => [f.name, value(f, data[f.name])]));

const content = (name) => read(name + '.json');

export function pages() {
  const start = defaults(content);
  return PAGES.map((p) => ({ doc: { _id: p.type, _type: p.type, ...fields(p.fields, start[p.type]) } }));
}

export function roles() {
  return defaultRoles(content).map(({ slug, source, open, closes, body, howToApply, ...r }) => ({
    doc: { _id: 'role-' + slug, _type: 'role', ...r, slug: { _type: 'slug', current: slug }, closes: new Date(closes).toISOString(), body: blocks(body), howToApply: blocks(howToApply) },
  }));
}
