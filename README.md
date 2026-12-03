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
    src/components/ header, footer, cards and symbols
    src/lib/        content loading (the part that will change for Sanity), links
    public/         styles, fonts, icons and images, served as they are
    data/           open roles
    _sessions/      events (JSON), listed in _index/sessions-list.json
    _pages/         page content (JSON)
    _projects/      project content (JSON)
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

There is no CMS yet: edit the JSON files, or the wording in `src/pages/`. Sanity is planned; see `docs/cms-plan.md`.
