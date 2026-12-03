// Starter layouts for new pages. Anything written as [Write: …] is a prompt for the editor,
// and the page cannot be published until every prompt has been replaced.
let count = 0;
const key = () => 'k' + (count++).toString(36);
const ask = (what) => `[Write: ${what}]`;

const para = (text, extra) => ({ _type: 'block', _key: key(), style: 'normal', markDefs: [], children: [{ _type: 'span', _key: key(), text, marks: [] }], ...extra });
const bullet = (text) => para(text, { listItem: 'bullet', level: 1 });
const item = (values) => ({ _type: 'item', _key: key(), ...values });
const block = (type, values) => ({ _type: type, _key: key(), ...values });

const text = (kicker, heading, body) => block('textBlock', { kicker, heading, body });
const questions = (heading, list) => block('questionsBlock', {
  kicker: 'Questions', heading,
  questions: list.map(([title, answer]) => item({ title, answer: [para(ask(answer))] })),
});
const banner = (tag, title, words, button, link) => block('bannerBlock', { tag, title, text: words, button, ...(link && { link }) });

export const LAYOUTS = [
  {
    id: 'openCall', title: 'Open call',
    value: {
      menu: 'none', location: 'Open call',
      intro: ask('one or two sentences saying what the open call is and who it is for'),
      blocks: [
        text('The call', 'What we are *looking for*', [para(ask('who should apply, and the kind of work or ideas you want to see'))]),
        block('numbersBlock', { numbers: [
          item({ figure: ask('number'), title: 'places' }),
          item({ figure: ask('number'), title: 'weeks' }),
          item({ figure: ask('year'), title: 'when it runs' }),
        ] }),
        text('What you get', 'What is *included*', [bullet(ask('the first thing people receive, such as a fee or mentoring')), bullet(ask('the second')), bullet(ask('the third'))]),
        questions('Before you *apply*', [['Who is it for?', 'who can apply'], ['What are the key dates?', 'deadline, decisions and start date'], ['Does it cost anything, or pay?', 'fees, payment or expenses']]),
        banner('Apply', 'Ready to apply?', ask('the deadline. Then paste the application form address into Button link, below'), 'Apply now'),
      ],
    },
  },
  {
    id: 'programme', title: 'Programme or project',
    value: {
      menu: 'none', location: 'Programme',
      intro: ask('one or two sentences saying what this is'),
      blocks: [
        block('imageTextBlock', { kicker: 'About', heading: 'What it *is*', body: [para(ask('what happens, who it is with and why it matters. Add a picture below, with a description'))], side: 'right' }),
        block('cardsBlock', { kicker: 'Inside', heading: 'What *happens*', cards: [1, 2, 3].map((n) => item({ title: ask(`part ${n} name`), text: ask(`a sentence about part ${n}`) })) }),
        block('eventsBlock', { kicker: 'Events', heading: 'Recent *events*', show: 'recent', city: 'anywhere', count: '3' }),
        banner('Get involved', 'Want to take part?', ask('what people can do next'), 'Get in touch', '/work-with-us/'),
      ],
    },
  },
  {
    id: 'simpleText', title: 'Simple text page',
    value: {
      menu: 'none',
      intro: ask('one sentence saying what this page is about'),
      blocks: [text('', ask('a heading'), [para(ask('your text. Add more blocks below if you need them'))])],
    },
  },
];

// Every prompt still left in a page.
export function promptsLeft(value) {
  if (typeof value === 'string') return value.match(/\[Write:[^\]]*\]?/g) || [];
  if (Array.isArray(value)) return value.flatMap(promptsLeft);
  if (value && typeof value === 'object') return Object.values(value).flatMap(promptsLeft);
  return [];
}
