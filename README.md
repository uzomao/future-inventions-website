# Future Inventions: new website (in progress)

This branch (`lex-wip`) holds the new design only. The current live site, with its Decap CMS, is on `main` of the original repo (the `upstream` remote).

Do not merge this branch into `main` until the new site is ready to replace the old one: it removes the old pages and the CMS. Bringing content updates from `main` into this branch is fine, for example `git fetch upstream && git checkout upstream/main -- _pages/hiring.json`.

## Run it locally

    python3 -m http.server 8123

Then open http://localhost:8123.

## Layout

    *.html          pages (index.html is the home page)
    assets/         shared styles, script, icons and images
    data/           open roles
    _sessions/      events (JSON), listed in _index/sessions-list.json
    _pages/         page content (JSON)
    _projects/      project content (JSON)
    images/         original images
    fonts/          Awoma
    tools/          make-webp.py
    docs/           plans, notes and the to-do list
    netlify.toml    deployment settings

## Preview password

The Netlify preview shows a password page (`netlify/edge-functions/password.js`). Set `PREVIEW_PASSWORD` in the Netlify project's environment variables, then redeploy. Without it the site stays closed. The local server doesn't ask for it.

## Images

After adding images, make the smaller copies and commit the results (needs `cwebp`):

    python3 tools/make-webp.py

## Editing content

There is no CMS on this branch yet: edit the JSON files directly. Sanity is planned; see `docs/cms-plan.md`.
