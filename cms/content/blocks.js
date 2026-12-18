// The blocks editors can stack on a new page. The Studio forms and the website both read this list.
const f = (name, type, title, extra) => ({ name, type, title, ...extra });
const s = (name, title, extra) => f(name, 'string', title, extra);
const t = (name, title, extra) => f(name, 'text', title, extra);
const r = (name, title) => f(name, 'rich', title);
const i = (name, title) => f(name, 'image', title);
const list = (name, title, of) => f(name, 'list', title, { of });
const choice = (name, title, options) => f(name, 'choice', title, { options });
const top = [s('kicker', 'Small label'), f('heading', 'heading', 'Heading')];

export const BLOCKS = [
  { type: 'textBlock', title: 'Text', fields: [...top, r('body', 'Text')] },
  { type: 'imageTextBlock', title: 'Image and text', fields: [...top, r('body', 'Text'), i('image', 'Picture'), choice('side', 'Picture on the', ['left', 'right'])] },
  { type: 'cardsBlock', title: 'Coloured cards', fields: [...top, list('cards', 'Cards', [s('title', 'Title'), t('text', 'Text'), i('image', 'Picture (optional)')])] },
  { type: 'galleryBlock', title: 'Photo gallery', fields: [...top, list('photos', 'Photos', [i('image', 'Photo')])] },
  { type: 'numbersBlock', title: 'Numbers', fields: [list('numbers', 'Numbers', [s('figure', 'Number'), s('title', 'What it counts')])] },
  { type: 'eventsBlock', title: 'Events list', fields: [...top, choice('show', 'Which events', ['recent', 'upcoming']), choice('city', 'From', ['anywhere', 'London', 'Abuja', 'Online']), choice('count', 'How many', ['3', '6', '9'])] },
  { type: 'questionsBlock', title: 'Questions', fields: [...top, list('questions', 'Questions', [s('title', 'Question'), r('answer', 'Answer')])] },
  { type: 'bannerBlock', title: 'Banner with button', fields: [s('tag', 'Small label'), s('title', 'Title'), t('text', 'Text'), s('button', 'Button words'), s('link', 'Button link', { help: 'A web address, an email link (mailto:…) or a page on this site such as /events/.', link: true })] },
];

// Addresses already used by the site, so a new page cannot take them.
export const TAKEN = ['about', 'what-we-do', 'events', 'work-with-us', 'hiring', 'school', 'lab', 'book', 'studio', '404', 'artworks', 'sessions', 'event', 'role', 'projects', 'assets', 'fonts', 'images'];
