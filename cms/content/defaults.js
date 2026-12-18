// The wording the site started with. It is used until a page exists in Sanity, and it is what the import copies there.
// `read` loads one of the content files, for example read('_pages/about').
export function defaults(read) {
  const split = (body) => body.split(/\n\s*- - -\s*\n/);
  const pic = (src, alt = '') => ({ src, alt });
  const photo = (name, alt) => pic(`/assets/img/photos/${name}.webp`, alt);
  const cutout = (name) => pic(`/assets/img/cutouts/${name}.webp`);
  const project = (name) => read('_projects/' + name);
  const about = read('_pages/about');
  const [aboutIntro, aboutSecond = ''] = split(about.body);
  const [, list = '', notes = ''] = aboutSecond.replace(/^\s*We at Future Inventions:\s*/, '').match(/^((?:\s*[*-] .*\n?)+)([\s\S]*)$/) || [null, aboutSecond];
  const book = project('our-book');
  const edition = (p) => /^(\d+ pages|Limited)/i.test(p.replace(/^[\s*_#]+/, ''));
  const bookParts = book.body.replace(/^\s*##\s.*\n/, '').split(/\n\s*\n/).filter((p) => p.trim());
  const work = read('_pages/work-with-us');
  const offerText = [
    'A session for your team, class or community on how technology works and who it serves.',
    'Working on an event or series? Give us a brief, and we can create and produce engaging ways to bring it to life and reach people.',
    'Panels, keynotes, lectures… We’re always looking for ways to share our research and experience with people.',
    'Looking for a partner to build, explore, or write about technology, civic participation, and imagination? We’ve got you.',
  ];
  const area = (name, title, fallback, button) => {
    const d = project(name);
    return { title, summary: d.summary || fallback, image: pic(d.thumbnail), button };
  };
  const everywhere = 'London · Abuja · Online';
  const numbers = [{ figure: '24', title: 'events across two programme cycles' }, { figure: '500+', title: 'people in our audience' }, { figure: '46%', title: 'come back to another event' }];
  const shape = 'Where we make provotypes, starting with Network as Infrastructure and Shape Shifter.';
  const shifter = 'An interactive work that moves with you, mimicking how dance is both innate knowledge and transmitted through gathering and learning from one another.';
  const demo = pic('/assets/img/uploads/img_1160.webp', 'Lex demonstrating Shape Shifter at the Creative Intelligence Festival, Southbank Centre');

  return {
    homePage: {
      location: everywhere, headline: 'We prototype *alternatives* to technology as we know it.',
      intro: 'A research & development lab, a community tech school, and a community of creative technologists, thinkers and curious people.',
      buttonEvents: "See what's on", buttonMore: 'What we do',
      cutout1: cutout('woman-talking'), cutout2: cutout('presenter-stripes'), cutout3: cutout('leopard-woman'),
      areasKicker: 'What we do', areasHeading: 'Four ways we *imagine technology otherwise*',
      areas: [
        { title: 'Community Technology School', text: 'Lectures, reading groups, film screenings and hands-on workshops. 24 events across two cycles, in London, online and Abuja.', link: 'Explore the school →' },
        { title: 'The Lab', text: 'A 10-week fellowship in 2027: three fellows, funded and collectively directed, making a tool or artwork that answers a community need.', link: 'About the Lab →' },
        { title: 'Our Book', text: '*Imagination As Protocol*: a 54-page community technology guide with no fixed beginning or end.', link: 'Read about the book →' },
        { title: 'The Studio', text: shape, link: 'Visit the Studio →' },
      ],
      areasNote: "Adinkra symbols, from the Akan peoples of Ghana and Côte d'Ivoire. Meanings to be confirmed with advisers before launch.",
      numbersKicker: 'The community so far', numbersHeading: 'Learning together, *in person and online*',
      numbers: [...numbers, { figure: '3', title: 'places: London, Abuja, online' }],
      eventsKicker: 'Events', eventsHeading: "What's on, *and what just happened*",
      nextShow: true, nextTitle: 'The Lab: fellowship opens 2027', nextText: 'Details announced January 2027.', nextButton: 'Get the update',
      instagramKicker: 'Instagram', instagramHeading: 'Follow along *@futureinventions.lab*', instagramNote: 'Placeholder grid. Will show the latest posts once the account is connected.',
      projectsKicker: 'Projects', projectsHeading: "Things we've *made together*",
      projects: [
        { title: 'Imagination As Protocol', text: 'Our book: theory, case studies, exercise sheets and resources for imagining technologies otherwise. Multiple covers, so you start wherever you end up.', image: pic('/assets/img/uploads/unnamed.webp', 'Imagination as Protocol: A Community Technology Guide, book cover') },
        { title: 'Shape Shifter', text: shifter, image: demo },
      ],
      archiveKicker: 'Archive', archiveHeading: 'Past events',
      newsKicker: 'Stay in the loop', newsHeading: "Get *invitations* to what we're building", newsText: 'Sign up to our mailing list on Mailchimp.', newsButton: 'Subscribe ↗', newsImage: cutout('table-group'),
    },
    aboutPage: {
      location: everywhere, headline: 'A collective *tech school*, seen through an afrocentric lens', photo: pic(about.thumbnail, 'Future Inventions'),
      // The introduction is written as one block, so each sentence gets its own paragraph.
      introKicker: 'Who we are', introText: aboutIntro.trim().replace(/([.!?])\s+(?=[A-Z])/g, '$1\n\n'),
      principlesKicker: 'What we hold to', principlesHeading: 'We at *Future Inventions*', principles: list.trim(), notes: notes.trim(),
      teamKicker: 'The team', teamHeading: "Who's *behind it*",
    },
    whatWeDoPage: {
      location: everywhere, headline: 'Four ways we *imagine technology* otherwise', intro: 'A community tech school, a lab, a book and a studio.',
      areas: [
        area('community-technology-school', 'Community Technology School', 'Lectures, reading groups, film screenings and hands-on workshops.', 'Explore the school →'),
        area('the-lab', 'The Lab', 'A fellowship launching in 2027.', 'About the Lab →'),
        area('our-book', 'Our Book', 'Imagination As Protocol: a community technology guide.', 'Read about the book →'),
        { ...area('our-artworks', 'The Studio', shape, 'Visit the Studio →'), summary: shape },
      ],
    },
    schoolPage: {
      location: everywhere, headline: 'Community *Technology* School',
      intro: 'Exploring technology critically, together. We centre Black people in our programming and welcome everyone with questions.',
      heroImage: photo('group', 'A large group posing together after a session'),
      photosKicker: 'In the room', photosHeading: 'What a session *looks like*',
      photos: [['sharing', 'Two people passing food at a gathering'], ['table', 'People talking around a lamp-lit table'], ['presenter', 'A presenter pointing at slides'], ['speaking', 'Someone speaking with their hands at a table'], ['laughing', 'Two people laughing at a table']].map(([n, a]) => ({ image: photo(n, a) })),
      methodsKicker: 'How we learn', methodsHeading: 'A multi-disciplinary *approach*',
      methods: [
        { title: 'Lectures', text: 'An introduction to the topic, its histories and who it affects. No experience needed.', image: photo('lecture', 'A speaker presenting to a seated audience') },
        { title: 'Reading groups / salons', text: 'Short texts to read together, discuss and question.', image: photo('reading', 'People in discussion around a long table') },
        { title: 'Film screenings', text: 'Watch, then talk about what the film imagines.', image: photo('screening', 'An audience facing a projector screen') },
        { title: 'Design workshops', text: 'Make something together: a dataset, a digital garden, or even an imagined future.', image: photo('workshop', 'People making something together at a table') },
      ],
      cyclesKicker: 'Programme cycles', cyclesHeading: "What we've asked so far",
      cycles: [
        { years: '2024–25', title: 'What Is Technology?', text: 'Digital colonialism, non-Western lineages of science, digital subcultures and speculative technological futures.' },
        { years: '2025–26', title: 'The Machine & Me', text: 'Critical AI literacy: how it works, whose knowledge it draws on, and what alternatives might exist.' },
      ],
      nextTitle: 'Next cycle', nextText: 'Theme and dates to be announced. Suggest a question you want us to take on.', nextButton: 'Hear first', nextIdea: true,
      numbers,
      recentKicker: 'From the school', recentHeading: 'Recent *gatherings*',
      resourcesKicker: 'Syllabi', resourcesHeading: 'Resource *lists*',
      resources: split(project('community-technology-school').body).map((part) => {
        const m = part.trim().match(/^# (.+?) Resource List\s*\n([\s\S]*)$/);
        return m && { title: m[1].replace(/:$/, ''), body: m[2].replace(/!\[[^\]]*\]\([^)]*\)/g, '').trim() };
      }).filter(Boolean),
    },
    labPage: {
      location: 'Community Technology Lab · 2027', headline: 'Three fellows. Ten weeks. *Made for community.*',
      intro: 'A funded, collectively directed period of research and design, ending in a tool or artwork that responds to community needs.', button: 'Get fellowship news',
      aboutKicker: 'What it is', aboutHeading: 'A school for *building* otherwise',
      aboutText: 'The Lab aims to widen public participation in conversations about technology through hands-on experimentation, developing models for community-led innovation that are inclusive, culturally grounded and designed with care.',
      statusTitle: 'Details announced January 2027', image: cutout('two-women'),
      perksKicker: 'What fellows get', perksHeading: 'Support to *make it real*',
      perks: [['Funding', 'A funded period of research and design.'], ['Mentorship', 'Guidance as your idea takes shape.'], ['Co-design sessions', 'Working alongside the community your tool is for.'], ['Guest workshops', 'Sessions led by invited practitioners.'], ['Production support', 'Help turning the idea into a tool or artwork.'], ['A showcase', 'Share the work at the end.']].map(([title, text]) => ({ title, text })),
      stepsKicker: 'How the year could run', stepsHeading: 'From open call *to showcase*', stepsIdea: true,
      steps: [['Jan–Mar', 'Open call and selection', 'Applications, shortlisting, interviews and welcoming three fellows.'], ['Weeks 1–3', 'Listen', 'Fellows research with their community and agree how the group makes decisions.'], ['Weeks 4–7', 'Prototype', 'Build, test and change course, with guest workshops and co-design sessions.'], ['Weeks 8–10', 'Make and share', 'Finish the tool or artwork and present it at the showcase.']].map(([when, title, text]) => ({ when, title, text })),
      faqKicker: 'Questions', faqHeading: 'Before you *apply*', faqIdea: true,
      faqs: [['Who is it for?', 'People with an idea for a tool that supports a community they belong to.'], ['Do I need to code?', 'No. Artists, organisers, researchers and makers could all apply.'], ['Where does it happen?', 'To be confirmed.'], ['Is it paid?', 'The fellowship is funded. Amounts to be announced.']].map(([title, answer]) => ({ title, answer })),
    },
    bookPage: {
      location: 'Our book · 2026', headline: 'Imagination *As Protocol*', intro: 'A community technology guide.', cover: pic(book.thumbnail, 'Imagination As Protocol, book cover'),
      body: bookParts.filter((p) => !edition(p)).join('\n\n'), details: bookParts.filter(edition).join('\n\n'), button: 'Ask about a copy →',
      moreKicker: 'More from us', moreHeading: 'Made *together*',
    },
    studioPage: {
      location: 'The Studio', headline: 'Things you can *play with*, learn from, and move with',
      intro: 'The Studio is the arm of Future Inventions that makes provotypes: early works built to provoke questions and conversation.', introIdea: true,
      artworksKicker: 'Our artworks',
      artworks: [
        { title: 'Network as Infrastructure', year: '2026', summary: 'An alternative history of community technology: a genealogy of community-owned communication infrastructures, tracing how Black, anti-colonial and grassroots traditions have imagined connection as a shared cultural practice.', credits: 'Concept by Future Inventions · Designed by Laurent Yee', image: pic('/assets/img/uploads/creativeintelligence-124.webp', 'Our timelines, showing how digital networks build on top of community ones') },
        { title: 'Shape Shifter', year: '2026', summary: shifter, credits: 'Designed by Future Inventions', image: demo },
      ],
      showTitle: 'Show our work', showText: 'Bring a work to your gallery, festival or classroom, with a workshop alongside it.', showButton: 'Talk to us', showIdea: true,
      nextTitle: 'Next work', nextText: 'A space for what comes out of the Studio in 2027.', nextButton: 'Hear first', nextIdea: true,
    },
    eventsPage: {
      location: everywhere, headline: 'Events: *gather, learn,* imagine', intro: 'Lectures, reading groups, film screenings and hands-on design workshops.',
      nextTitle: 'The Lab: fellowship opens 2027', nextText: 'No dated events right now. Lab details are announced in January 2027.', nextButton: 'Get the update',
      inviteTitle: 'Want to bring one of these workshops to your community, venue or organisation?', inviteText: 'Reach out and we can adapt it for you.', inviteButton: 'Work with us →',
      archiveKicker: 'Archive', archiveHeading: 'Past *events*',
    },
    workPage: {
      location: everywhere, headline: 'Work *with us*', intro: work.introduction.replace(/\s*You can reach out to us about:\s*$/, ''), button: 'Tell us your idea ↓',
      heroImage: photo('lecture', 'A speaker presenting to a seated audience'),
      offersKicker: 'What you can ask us about', offersHeading: 'Four ways to *team up*', offers: work.opportunities.map((title, n) => ({ title, text: offerText[n] || '' })),
      formKicker: 'Get in touch', formHeading: 'Tell us *your idea*', formPrompt: work.form_prompt, tallyId: 'q5LJ0d',
      hiringTitle: 'Want to join the team?', hiringButton: 'See hiring →',
    },
    hiringPage: {
      location: 'Join us', headline: 'Roles at *Future Inventions*',
      introText: 'We’re a small team and primarily volunteer-run, but we hope there will be more paid opportunities as we grow. Check here for any that come up, or [email us](mailto:futureinventions.lab@gmail.com?subject=Volunteering) if you’re looking to volunteer a few hours or support a specific event!',
      openKicker: 'Open now', noneTitle: 'No open roles right now', noneText: 'Join the mailing list to hear about the next one.', noneButton: 'Subscribe', closedKicker: 'Recently closed',
    },
    siteSettings: {
      email: 'futureinventions.lab@gmail.com', mailingList: 'https://mailchi.mp/308351e614ad/sign-up-to-future-inventionss-mailing-list',
      instagram: 'https://www.instagram.com/futureinventions.lab/', linkedin: 'https://www.linkedin.com/company/future-inventions-cic/',
    },
  };
}

// Roles written in data/roles.json, with their text taken from the Hiring content file.
export function defaultRoles(read) {
  return read('data/roles').roles.map((role) => {
    // The opening block of the text is already shown above the description.
    const parts = read(role.source).body.replace(/ @(?=[\w.]+@)/g, ' ').split(/\n\s*- - -\s*\n/).slice(1);
    const apply = (p) => /How to Apply/i.test(p);
    return { ...role, body: parts.filter((p) => !apply(p)).join('\n\n').replace(/^.*Applications close:.*$/m, ''), howToApply: parts.filter(apply).join('\n\n') };
  });
}
