// Reading from Sanity while the site is built. Only published content is visible here.
import { createClient } from '@sanity/client';
import { toHTML, uriLooksSafe, escapeHTML } from '@portabletext/to-html';
import { projectId, dataset } from '../../cms/project.js';

const client = createClient({ projectId, dataset, apiVersion: '2025-02-19', useCdn: false, perspective: 'published' });

// If Sanity cannot be reached the build fails, and the previous version of the site stays up.
export const fromSanity = (query, params = {}) => client.fetch(query, params);

export function imageUrl(ref) {
  // Image references look like image-<id>-<width>x<height>-<format>.
  const m = /^image-(\w+)-(\d+x\d+)-(\w+)$/.exec(ref || '');
  return m ? `https://cdn.sanity.io/images/${projectId}/${dataset}/${m[1]}-${m[2]}.${m[3]}?w=1600&fit=max&auto=format&q=80` : '';
}

export function richText(value) {
  if (!value) return '';
  return toHTML(value, {
    components: {
      marks: {
        link: ({ children, value: link }) => {
          const href = link?.href || '';
          if (!uriLooksSafe(href)) return children;
          const away = /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `<a href="${escapeHTML(href)}"${away}>${children}</a>`;
        },
      },
      types: {
        image: ({ value: image }) => {
          const src = imageUrl(image?.asset?._ref);
          return src ? `<img src="${src}" alt="${escapeHTML(image.alt || '')}" loading="lazy">` : '';
        },
      },
    },
  });
}
