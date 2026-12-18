import { getContent, getCustomPages, getCopies } from './pages.js';

// Each link is [address, label, optional class].
export async function nav() {
  const settings = await getContent('siteSettings');
  const extra = [...await getCustomPages(), ...await getCopies()];
  const links = (where) => extra.filter((p) => where.includes(p.menu)).map((p) => [`/${p.slug}/`, p.title]);
  return {
    settings,
    main: [['/about/', 'Who we are'], ['/what-we-do/', 'What we do'], ['/events/', 'Events'], ['/work-with-us/', 'Work with us']],
    topExtra: links(['top']),
    footerExtra: links(['top', 'footer']),
    subscribe: [settings.mailingList, 'Subscribe', 'subscribe'],
    contact: ['mailto:' + settings.email, 'Contact'],
    hiring: ['/hiring/', 'Hiring'],
  };
}
