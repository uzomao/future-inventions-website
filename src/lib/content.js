// All content loading goes through this file, so moving to Sanity only means rewriting these functions.
// It runs on the server when a page is visited, not in the visitor's browser.
import { marked } from 'marked';
import sanitize from 'sanitize-html';
import images from '../data/images.json';
import { fromSanity, richText } from './sanity.js';
import { perRequest } from './request.js';
import { defaultRoles } from '../../cms/content/defaults.js';

// The starting content files are packed into the server code, which cannot browse the project folder.
const files = import.meta.glob(['/_sessions/*.json', '/_pages/*.json', '/_index/*.json'], { eager: true, import: 'default' });
const read = (file) => files['/' + file];

// Use the smaller WebP copy when there is one (see tools/make-webp.py); new uploads fall back to the original.
export function img(src) {
  if (!src || /^https?:/.test(src)) return src;
  const key = src.startsWith('/') ? src : '/' + src;
  return images[src] || images[key] || key;
}

export function md(text) {
  return sanitize(marked.parse(text || '', { breaks: true, async: false }), {
    allowedTags: sanitize.defaults.allowedTags.concat(['img', 'del']),
    allowedAttributes: { a: ['href', 'title', 'target', 'rel'], img: ['src', 'alt', 'title', 'loading'] },
    transformTags: {
      a: (tag, a) => ({ tagName: tag, attribs: /^https?:/.test(a.href || '') ? { ...a, target: '_blank', rel: 'noopener noreferrer' } : a }),
      img: (tag, a) => ({ tagName: tag, attribs: { ...a, src: img(a.src), loading: 'lazy' } }),
    },
  });
}

export const getPage = (name) => read(name + '.json');
// The current content files are single blocks of text, divided by "- - -".
export const sections = (body) => body.split(/\n\s*- - -\s*\n/);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });

function dates(day) {
  const p = day.split('-');
  return { day, year: p[0], dateText: p.length === 3 ? Number(p[2]) + ' ' + MONTHS[p[1] - 1] + ' ' + p[0] : '' };
}

function shape(slug, d) {
  // Read the calendar date as written, so it doesn't shift with time zones.
  const day = String(d.date || '').slice(0, 10);
  const venue = /^(venue|-)?$/i.test((d.venue || '').trim()) ? '' : d.venue.trim();
  const where = venue + ' ' + d.title;
  const city = /virtual|online/i.test(where) ? 'Online' : /abuja/i.test(where) ? 'Abuja'
    : /london|ustwo|newspeak|tate|southbank/i.test(where) ? 'London' : '';
  const booking = d.booking || (String(d.body).match(/https?:\/\/(?:www\.)?eventbrite\.[a-z.]+\/[^\s)\]]+/) || [])[0] || '';
  return {
    slug, title: d.title.replace(/\s+/g, ' ').trim(), html: eventHtml(d.body), image: img(d.thumbnail),
    venue, city, booking: /^https?:/.test(booking) ? booking : '', ...dates(day),
  };
}

// The descriptions use single line breaks between paragraphs, so give each line its own paragraph.
const eventHtml = (body) => md(String(body).replace(/\\\n/g, '\n').replace(/\n+/g, '\n\n'));

// Newest first. Events come from Sanity once it holds any; until then, from the content files.
async function loadEvents() {
  const remote = await fromSanity(`*[_type == "event" && defined(slug.current)]{
    "slug": slug.current, title, date, venue, city, booking, body, hidden, imageAlt, "image": image.asset->url }`);
  const list = remote.length
    ? remote.filter((d) => !d.hidden).map((d) => {
        // The calendar date as it is in London, which Abuja shares for evening events.
        const day = d.date ? new Date(d.date).toLocaleDateString('en-CA', { timeZone: 'Europe/London' }) : '';
        return {
          slug: d.slug, title: d.title || 'Untitled event', venue: d.venue || '', city: d.city || '', booking: d.booking || '',
          image: d.image ? d.image + '?w=1600&fit=max&auto=format&q=80' : '', imageAlt: d.imageAlt,
          html: richText(d.body), ...dates(day),
        };
      })
    // Like the live site, only events listed in the index are shown.
    : read('_index/sessions-list.json').sessions
        .filter((slug) => read('_sessions/' + slug + '.json'))
        .map((slug) => shape(slug, read('_sessions/' + slug + '.json')));
  return list.sort((a, b) => b.day.localeCompare(a.day));
}

// A 4:3 crop around the point the editor marked, usually the face.
function portrait({ photo, focus }) {
  if (!photo) return '';
  const point = focus ? `&crop=focalpoint&fp-x=${focus.x}&fp-y=${focus.y}` : '';
  return `${photo}?w=800&h=600&fit=crop${point}&auto=format&q=80`;
}

async function loadTeam() {
  const remote = await fromSanity('*[_type == "person"] | order(order asc, name asc){ name, role, bio, website, "photo": photo.asset->url, "focus": photo.hotspot{ x, y } }');
  if (remote.length) {
    return remote.map((p) => ({ name: p.name, role: p.role, website: p.website, bio: richText(p.bio), photo: portrait(p) }));
  }
  // The About text is one block: intro, principles, then one part per person.
  return sections(getPage('_pages/about').body).slice(2).map((part) => {
    const lines = part.replace(/^\s*The team:\s*/, '').trim().split('\n');
    return { name: lines.shift(), bio: md(lines.join('\n').trim()) };
  });
}

export const getEvents = perRequest(loadEvents);
export const getTeam = perRequest(loadTeam);

export const isOpen = (role) => Date.now() < Date.parse(role.closes);
async function loadRoles() {
  const remote = await fromSanity(`*[_type == "role" && defined(slug.current)] | order(closes desc){
    "slug": slug.current, title, programme, type, dates, place, time, pay, closes, closesText, applyUrl, description, body, howToApply }`);
  const list = remote.length
    ? remote.map((r) => ({ ...r, body: richText(r.body), howToApply: richText(r.howToApply) }))
    : defaultRoles(getPage).map((r) => ({ ...r, body: md(r.body), howToApply: md(r.howToApply) }));
  return list;
}
export const getRoles = perRequest(loadRoles);
