// All content loading goes through this file, so moving to Sanity only means rewriting these functions.
// It runs while the site is being built, not in the visitor's browser.
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import sanitize from 'sanitize-html';
import images from '../data/images.json';

const read = (file) => JSON.parse(fs.readFileSync(path.join(process.cwd(), file), 'utf-8'));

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

function shape(slug, d) {
  // Read the calendar date as written, so it doesn't shift with time zones.
  const day = String(d.date || '').slice(0, 10), p = day.split('-');
  const venue = /^(venue|-)?$/i.test((d.venue || '').trim()) ? '' : d.venue.trim();
  const where = venue + ' ' + d.title;
  const city = /virtual|online/i.test(where) ? 'Online' : /abuja/i.test(where) ? 'Abuja'
    : /london|ustwo|newspeak|tate|southbank/i.test(where) ? 'London' : '';
  const booking = d.booking || (String(d.body).match(/https?:\/\/(?:www\.)?eventbrite\.[a-z.]+\/[^\s)\]]+/) || [])[0] || '';
  return {
    slug, title: d.title.replace(/\s+/g, ' ').trim(), body: d.body, image: img(d.thumbnail),
    venue, city, booking: /^https?:/.test(booking) ? booking : '', day, year: p[0],
    dateText: p.length === 3 ? Number(p[2]) + ' ' + MONTHS[p[1] - 1] + ' ' + p[0] : '',
  };
}

// Newest first. Like the live site, only events listed in the index are shown.
export function getEvents() {
  return read('_index/sessions-list.json').sessions
    .filter((slug) => fs.existsSync(path.join(process.cwd(), '_sessions', slug + '.json')))
    .map((slug) => shape(slug, read('_sessions/' + slug + '.json')))
    .sort((a, b) => b.day.localeCompare(a.day));
}

export const isOpen = (role) => Date.now() < Date.parse(role.closes);
export const getRoles = () => read('data/roles.json').roles;
