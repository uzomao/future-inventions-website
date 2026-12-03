# Future Inventions: new website (in progress)

The `astro` and `lex-wip` branches hold the new design only; `astro` is the version built with Astro. The current live site, with its Decap CMS, is on `main` of the original repo (the `upstream` remote).

Do not merge this branch into `main` until the new site is ready to replace the old one: it removes the old pages and the CMS. Bringing content updates from `main` into this branch is fine, for example `git fetch upstream && git checkout upstream/main -- _pages/hiring.json`. New images from there land in `images/`; move them into `public/images/`.

## Run it locally

Needs Node 22 or newer.

    npm install
    npm run dev

Then open http://localhost:4321. `npm run build` makes the finished site in `dist/`.

## Layout

    src/pages/      one file per page (events and roles have one template each)
    src/layouts/    the page frame
    src/components/ header, footer, cards, symbols and page-builder blocks
    src/lib/        content loading from Sanity or files, links
    public/         styles, fonts, icons and images, served as they are
    data/           open roles
    _sessions/      events (JSON), listed in _index/sessions-list.json
    _pages/         page content (JSON)
    _projects/      project content (JSON)
    cms/            Sanity Studio and the import script
    tools/          make-webp.py
    docs/           plans, notes and the to-do list
    netlify.toml    build and redirect settings

Pages are built ahead of time, so a content change shows after the next build. Upcoming and past events, and open and closed roles, are also checked in the visitor's browser.

## Preview password

The Netlify preview shows a password page (`netlify/edge-functions/password.js`). Set `PREVIEW_PASSWORD` in the Netlify project's environment variables, then redeploy. Without it the site stays closed. The local server doesn't ask for it.

## Images

After adding images, make the smaller copies and commit the results (needs `cwebp`):

    python3 tools/make-webp.py

## Editing content

Content is edited in Sanity (project `jre0vnb7`, dataset `production`): events, team, hiring roles, the wording and pictures of each page, and site settings. Editors sign in at https://future-inventions.sanity.studio (they need an invite to the Sanity project). After changing anything in `cms/`, run `npm run deploy` there to update it.

The Studio's code lives in `cms/`:

    cd cms
    npm install
    npm run login     # once
    npm run dev       # then open http://localhost:3333

`npm run import` copies the starting content into Sanity. It only adds what is missing and never overwrites. `npm run check-import` shows what it would add without signing in.

The site reads Sanity when it is built. Anything not yet in Sanity comes from the starting wording in `cms/content/defaults.js` and the JSON files; once it is in Sanity, editing those files no longer changes the site.

To add a field to a page: add it to `cms/content/spec.js` (the Studio form), give it starting wording in `cms/content/defaults.js`, and use it in the page in `src/pages/`. Layout, colours and symbols stay in the code, as does the main menu.

## New pages (page builder)

In the Studio, **New pages** makes a page by stacking blocks: text, image and text, coloured cards, photo gallery, numbers, events list, questions and a banner with a button. Give it a name, press Generate for the web address, add blocks and Publish. It can be linked from the top menu, the footer or nowhere. It appears on the site after the next build.

A new page can start blank or from a starter layout: **Open call**, **Programme or project** or **Simple text page**. Starter layouts contain `[Write: …]` prompts, and the Studio won't publish until each one is replaced or deleted. Layouts are in `cms/content/layouts.js`.

To add a kind of block: describe its fields in `cms/content/blocks.js`, then draw it in `src/components/Block.astro`. Addresses the site already uses are listed as `TAKEN` in the same `blocks.js`; add to it when adding a page in code.
