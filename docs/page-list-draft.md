# Future Inventions: page list and fields (draft, 2 Dec 2026)

Built from the current site content and the home mock-up (`mockup-home.html`). To be checked against Uzoma's IA.

Key: **have** = content exists today · **mock-up** = typed into the mock-up, needs a home · **new** = needs writing or deciding.

## Pages

| # | Page | URL | Type in Sanity | Content today |
|---|------|-----|----------------|---------------|
| 1 | Home | `/` | single document | mock-up |
| 2 | About | `/about` | single document | have |
| 3 | Events (upcoming + past) | `/events` | single document + Event list | have |
| 4 | Event | `/events/name` | one per Event | have (24) |
| 5 | Community Technology School | `/school` | single document | have |
| 6 | The Lab | `/lab` | single document | have (short) |
| 7 | Our Book | `/book` | single document | have |
| 8 | Our Artworks | `/artworks` | single document + Artwork list | have (2 works) |
| 9 | Work with us | `/work-with-us` | single document | have |
| 10 | Hiring | `/hiring` | single document + Role list | have |
| 11 | Contact | `/contact` | single document | have |
| 12 | Other pages | `/name` | editors create these | new |

Old addresses (`sessions.html?file=…`, `projects/…html`) need redirects.

## Shared across the site

**Site settings:** name, logo (have) · tagline (have) · locations (have) · menu items and order (have) · email, Instagram, Are.na, mailing list link (have) · footer text and symbol credit (mock-up) · default sharing image and description (new).

## Fields by page

### Home
- Hero: headline, intro, location line, buttons (label + link) · mock-up
- Hero collage: 3 cut-out images with descriptions · mock-up
- Focus areas (4): name, short text, colour, symbol, linked page · mock-up, names to agree
- Numbers (up to 4): figure, label · mock-up
- Announcement banner: on/off, title, text, link · mock-up
- Featured events: filled automatically from upcoming, then most recent
- Instagram: heading, handle, link · mock-up
- Featured projects: pick from Book and Artworks · mock-up
- Newsletter: heading, text, sign-up link · mock-up

### About
- Title, intro, main image · have
- Principles (list) and footnotes · have, currently inside one text block
- Team: pick from People · have

### Events
- Page title, intro, "no upcoming events" message · new

### Event
- Title, date and start time, image · have
- Venue · have · City: London / Abuja / Online · new
- Description · have
- Short summary, image description · new
- Booking link · new as a field (some are inside the description)
- Programme cycle: What Is Technology? / The Machine & Me · new as a field
- Badge symbol · mock-up · Hide from site · new

### Community Technology School
- Title, intro, main image · have
- Numbers: events, audience, return rate · have
- Programme cycles: name, years, description · have
- Resource lists: title, image, "full list" link, links grouped as Explore / Read / Watch / Listen · have

### The Lab
- Title, description, image · have
- Status line ("opens 2027") · mock-up
- Fellowship details: length, places, dates, what's included · partly have
- Apply button: on/off, link · new

### Our Book
- Book title, cover image, description · have
- Details: pages, commissioned by, designer, printer, edition · have
- Gallery · new · How to get a copy: label, link, availability · new

### Our Artworks
- Page title, intro · new
- Each **Artwork:** title, year, description, credits, images with captions · have

### Work with us
- Title, introduction, list of what people can ask for, form prompt · have
- Form link (currently Tally) · have, typed into the page

### Hiring
- Title, intro, "no open roles" message · partly have
- Each **Role:** title, contract type, dates, location, time, pay, summary, job description file, how to apply, closing date, open/closed · have, as one text block

### Contact
- Title, text, email, social and mailing list links · have

### People (reused on About and elsewhere)
- Name, bio, photo (new), website, city, order

### Other pages
- Title, URL, show in menu, and blocks: text, image, gallery, events list, people, button

## Content to tidy before moving it

- The Lab page says **four** fellows; the Hiring page on `main` says **three** people.
- 3 of 24 events are not in the sessions index, so they don't show on the site.
- "Screening: Seeking Mavis Beacon" has the venue "Venue".
- Several Memory x AI entries look like duplicates.
- "Announcing Cycle Two" is an announcement, not an event.
- The mailing list link goes through an Instagram redirect with tracking codes; use the direct Mailchimp link.

## Questions for Uzoma and the team

1. Does the IA keep School, Lab, Book and Artworks as four areas? What are they called?
2. Is there a Projects overview page, or do the four sit directly in the menu?
3. Should resource lists get their own page?
4. Does Hiring stay separate from Work with us?
5. Who will edit the site, and how many people?
6. What is missing: partners, press, donate, shop?

## Order of work

All on `lex-wip`; `main` stays as the live site.

1. **Now, without the IA:** shared styles, header and footer from the mock-up; Events and Event pages; tidy the content above.
2. **When the IA arrives:** settle this list, then build the remaining pages.
3. **Sanity:** set up the fields, move content across, connect the pages.
4. **Review:** preview link, test with an editor, check mobile, fonts licence, symbol meanings, redirects.
5. **Switch:** final content copy from `main`, merge, retire the old CMS.
