// The fields on every page. The Studio forms, the import and the website all read this list.
// Types: string, text (several lines), heading (*stars* highlight words), rich (formatted text),
// image (with description), boolean, list (repeating group).
const f = (name, type, title, extra) => ({ name, type, title, ...extra });
const s = (name, title, extra) => f(name, 'string', title, extra);
const t = (name, title, extra) => f(name, 'text', title, extra);
const h = (name, title) => f(name, 'heading', title);
const r = (name, title, extra) => f(name, 'rich', title, extra);
const i = (name, title) => f(name, 'image', title);
const b = (name, title) => f(name, 'boolean', title);
const list = (name, title, of, extra) => f(name, 'list', title, { of, ...extra });
// The "Idea · not confirmed" labels were removed. Their switches stay, hidden, so saved pages show no warnings.
const idea = (name) => f(name, 'boolean', 'Idea, not confirmed', { hidden: true });
const section = (prefix, label) => [s(prefix + 'Kicker', label + ': small label'), h(prefix + 'Heading', label + ': heading')];
const hero = [s('location', 'Top: small label'), h('headline', 'Top: headline'), t('intro', 'Top: introduction')];

export const PAGES = [
  { type: 'homePage', title: 'Home', fields: [
    ...hero, s('buttonEvents', 'Top: first button'), s('buttonMore', 'Top: second button'),
    i('cutout1', 'Top: first cut-out photo'), i('cutout2', 'Top: second cut-out photo'), i('cutout3', 'Top: third cut-out photo'),
    ...section('areas', 'What we do'),
    list('areas', 'What we do: cards', [s('title', 'Title'), r('text', 'Text'), s('link', 'Link words')], { fixed: 'School, Lab, Book, Studio, in that order.' }),
    t('areasNote', 'What we do: note underneath'),
    ...section('numbers', 'Numbers'), list('numbers', 'Numbers', [s('figure', 'Number'), s('title', 'What it counts')]),
    ...section('events', 'Events'),
    b('nextShow', 'Show the announcement banner'), s('nextTitle', 'Banner: title'), s('nextText', 'Banner: text'), s('nextButton', 'Banner: button (goes to the mailing list)'),
    ...section('instagram', 'Instagram'), t('instagramNote', 'Instagram: note'),
    ...section('projects', 'Projects'),
    list('projects', 'Projects', [s('title', 'Title'), t('text', 'Text'), i('image', 'Picture')], { fixed: 'Book first, then Studio work.' }),
    ...section('archive', 'Past events strip'),
    ...section('news', 'Mailing list'), t('newsText', 'Mailing list: text'), s('newsButton', 'Mailing list: button'), i('newsImage', 'Mailing list: cut-out photo'),
  ] },
  { type: 'aboutPage', title: 'About', fields: [
    s('location', 'Top: small label'), h('headline', 'Top: headline'), i('photo', 'Large photo'),
    s('introKicker', 'Who we are: small label'), r('introText', 'Who we are: text'),
    ...section('principles', 'Principles'), r('principles', 'Principles (a bulleted list)'), r('notes', 'Footnotes'),
    ...section('team', 'Team'),
  ] },
  { type: 'whatWeDoPage', title: 'What we do', fields: [
    ...hero, list('areas', 'Areas', [s('title', 'Title'), t('summary', 'Summary'), i('image', 'Picture'), s('button', 'Button')], { fixed: 'School, Lab, Book, Studio, in that order.' }),
  ] },
  { type: 'schoolPage', title: 'School', fields: [
    ...hero, i('heroImage', 'Top: photo'),
    ...section('photos', 'Photos'), list('photos', 'Photos', [i('image', 'Photo')]),
    ...section('methods', 'How we learn'), list('methods', 'How we learn: cards', [s('title', 'Title'), t('text', 'Text'), i('image', 'Photo')]),
    ...section('cycles', 'Programme cycles'), list('cycles', 'Cycles', [s('years', 'Years'), s('title', 'Name'), t('text', 'Text')]),
    s('nextTitle', 'Next cycle: title'), t('nextText', 'Next cycle: text'), s('nextButton', 'Next cycle: button'), idea('nextIdea'),
    list('numbers', 'Numbers', [s('figure', 'Number'), s('title', 'What it counts')]),
    ...section('recent', 'Recent events'),
    ...section('resources', 'Resource lists'), list('resources', 'Resource lists', [s('title', 'Name'), r('body', 'Links')]),
  ] },
  { type: 'labPage', title: 'The Lab', fields: [
    ...hero, s('button', 'Top: button (goes to the mailing list)'),
    ...section('about', 'What it is'), t('aboutText', 'What it is: text'), s('statusTitle', 'Status line'), i('image', 'Cut-out photo'),
    ...section('perks', 'What fellows get'), list('perks', 'What fellows get', [s('title', 'Title'), t('text', 'Text')]),
    ...section('steps', 'How the year runs'), idea('stepsIdea'), list('steps', 'Steps', [s('when', 'When'), s('title', 'Title'), t('text', 'Text')]),
    ...section('faq', 'Questions'), idea('faqIdea'), list('faqs', 'Questions', [s('title', 'Question'), r('answer', 'Answer')]),
  ] },
  { type: 'bookPage', title: 'Book', fields: [
    ...hero, i('cover', 'Book cover'), r('body', 'Description'), r('details', 'Details of the edition'), s('button', 'Button (sends an email)'),
    ...section('more', 'More from us'),
  ] },
  { type: 'studioPage', title: 'The Studio', fields: [
    ...hero, idea('introIdea'), s('artworksKicker', 'Artworks: small label'),
    list('artworks', 'Artworks', [s('title', 'Title'), s('year', 'Year'), t('summary', 'Description'), s('credits', 'Credits'), i('image', 'Picture (its description is shown as the caption)')]),
    s('showTitle', 'Show our work: title'), t('showText', 'Show our work: text'), s('showButton', 'Show our work: button (sends an email)'), idea('showIdea'),
    s('nextTitle', 'Next work: title'), t('nextText', 'Next work: text'), s('nextButton', 'Next work: button (goes to the mailing list)'), idea('nextIdea'),
  ] },
  { type: 'eventsPage', title: 'Events page', fields: [
    ...hero,
    s('nextTitle', 'When nothing is upcoming: title'), t('nextText', 'When nothing is upcoming: text'), s('nextButton', 'When nothing is upcoming: button'),
    s('inviteTitle', 'Invitation: title'), t('inviteText', 'Invitation: text'), s('inviteButton', 'Invitation: button (goes to Work with us)'),
    ...section('archive', 'Archive'),
  ] },
  { type: 'workPage', title: 'Work with us', fields: [
    ...hero, s('button', 'Top: button'), i('heroImage', 'Top: photo'),
    ...section('offers', 'Ways to work together'), list('offers', 'Ways to work together', [s('title', 'Title'), t('text', 'Text')]),
    ...section('form', 'Form'), t('formPrompt', 'Form: introduction'), s('tallyId', 'Form: Tally form code', { help: 'The last part of the Tally link.' }),
    s('hiringTitle', 'Hiring banner: title'), s('hiringButton', 'Hiring banner: button'),
  ] },
  { type: 'hiringPage', title: 'Hiring page', fields: [
    s('location', 'Top: small label'), h('headline', 'Top: headline'), r('introText', 'Top: introduction'),
    s('openKicker', 'Open roles: small label'), s('noneTitle', 'No open roles: title'), t('noneText', 'No open roles: text'), s('noneButton', 'No open roles: button'),
    s('closedKicker', 'Closed roles: small label'),
  ] },
  { type: 'siteSettings', title: 'Site settings', fields: [
    s('email', 'Contact email'), s('mailingList', 'Mailing list sign-up link'), s('instagram', 'Instagram link'), s('linkedin', 'LinkedIn link'),
  ] },
];
