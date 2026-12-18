// Old addresses, so existing links keep working. They live here rather than in netlify.toml
// because the server code that makes the pages answers before netlify.toml redirects are read.

// Links like /sessions?file=name pointed at one item.
const ITEMS = {
  '/sessions': ['file', '/events/'], '/sessions.html': ['file', '/events/'],
  '/event': ['e', '/events/'], '/event.html': ['e', '/events/'],
  '/role': ['r', '/hiring/'], '/role.html': ['r', '/hiring/'],
};

const PAGES = {
  '/sessions': '/events/', '/sessions.html': '/events/', '/event.html': '/events/', '/role.html': '/hiring/',
  '/artworks': '/studio/', '/artworks.html': '/studio/',
  '/projects/community-technology-school': '/school/', '/projects/community-technology-school.html': '/school/',
  '/projects/the-lab': '/lab/', '/projects/the-lab.html': '/lab/',
  '/projects/our-book': '/book/', '/projects/our-book.html': '/book/',
  '/projects/our-artworks': '/studio/', '/projects/our-artworks.html': '/studio/',
  ...Object.fromEntries(['about', 'what-we-do', 'events', 'work-with-us', 'hiring', 'school', 'lab', 'book', 'studio']
    .map((name) => [`/${name}.html`, `/${name}/`])),
};

// The new address for an old one, or nothing.
export function movedTo(url) {
  const path = url.pathname.replace(/(.)\/$/, '$1');
  if (Object.hasOwn(ITEMS, path)) {
    const [key, folder] = ITEMS[path];
    const item = url.searchParams.get(key);
    if (item) return `${folder}${encodeURIComponent(item)}/`;
  }
  return Object.hasOwn(PAGES, path) ? PAGES[path] : undefined;
}
