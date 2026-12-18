// The wording and pictures of each page: from Sanity once the page exists there, otherwise the starting wording.
import { PAGES } from '../../cms/content/spec.js';
import { defaults } from '../../cms/content/defaults.js';
import { BLOCKS, TAKEN } from '../../cms/content/blocks.js';
import { COPYABLE } from '../../cms/content/copies.js';
import { getPage, md, img } from './content.js';
import { fromSanity, richText, imageUrl } from './sanity.js';
import { perRequest } from './request.js';

function shape(field, v, saved) {
  if (field.type === 'rich') return Array.isArray(v) ? richText(v) : md(v || '');
  if (field.type === 'image') {
    const src = saved ? imageUrl(v?.asset?._ref) : v?.src && img(v.src);
    return src ? { src, alt: v.alt || '' } : null;
  }
  if (field.type === 'list') return (v || []).map((item) => fields(field.of, item, saved));
  if (field.type === 'boolean') return !!v;
  if (field.type === 'choice') return field.options.includes(v) ? v : field.options[0];
  if (field.link) return /^(https?:\/\/|mailto:|\/(?!\/))/.test(v || '') ? v : '';
  return v || '';
}
const fields = (list, data, saved) => Object.fromEntries(list.map((f) => [f.name, shape(f, data[f.name], saved)]));

const saved = perRequest(() => fromSanity('*[_id in $ids]', { ids: PAGES.map((p) => p.type) }));

export async function getContent(type) {
  const doc = (await saved()).find((d) => d._id === type);
  return fields(PAGES.find((p) => p.type === type).fields, doc || defaults(getPage)[type], !!doc);
}

const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Turns "Work *with us*" into a heading with the starred words highlighted.
export function hl(text, kind = '', style = '') {
  return escape(text).replace(/\*([^*]+)\*/g, `<span class="${('hl ' + kind).trim()}"${style ? ` style="${style}"` : ''}>$1</span>`);
}
export const WHITE_MARK = 'background:linear-gradient(transparent 12%,#fff 12% 90%,transparent 90%)';

// Pages built from blocks in Sanity.
async function loadCustomPages() {
  const docs = await fromSanity('*[_type == "customPage" && defined(slug.current)] | order(title asc)');
  return docs.filter((d) => usable(d.slug.current)).map((d) => ({
    slug: d.slug.current, title: d.title || 'Untitled page', menu: d.menu, location: d.location || '', headline: d.headline || d.title || '', intro: d.intro || '',
    blocks: (d.blocks || []).flatMap((block) => {
      const kind = BLOCKS.find((b) => b.type === block._type);
      return kind ? [{ type: kind.type, ...fields(kind.fields, block, true) }] : [];
    }),
  }));
}
export const getCustomPages = perRequest(loadCustomPages);

const usable = (slug) => /^[a-z0-9-]+$/.test(slug) && !TAKEN.includes(slug);

// Copies of the site's own pages, made with Duplicate in the Studio.
async function loadCopies() {
  const docs = await fromSanity('*[_type in $types && !(_id in $types) && defined(slug.current)] | order(title asc)', { types: COPYABLE });
  return docs.filter((d) => usable(d.slug.current)).map((d) => ({
    slug: d.slug.current, title: d.title || 'Untitled page', menu: d.menu, type: d._type,
    content: fields(PAGES.find((p) => p.type === d._type).fields, d, true),
  }));
}
export const getCopies = perRequest(loadCopies);

