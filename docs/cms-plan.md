# CMS migration plan: Future Inventions website → Sanity (hybrid page model)

Continues an earlier plan from a chat that was lost. Decisions confirmed on 2026-10-12: **Sanity**, a **hybrid** page model, and a **new IA that Lex will share**.

## Context

The site is static HTML/JS on Netlify. It uses Decap CMS (`admin/config.yml`, git-gateway + Netlify Identity) and stores content as JSON in `_sessions/`, `_pages/` and `_index/`, which the browser fetches at runtime.

**Goal:** non-technical editors publish to the site by themselves. The CMS should be organised so it's obvious where each thing lives and which page it belongs to. New content, a new information architecture and new pages are coming. The work is done on a **separate branch**, so the live site keeps running on `main` until the new version is approved.

Problems with the current setup:
- **Sessions only appear if listed by hand.** A session shows on the site only after its slug is typed into `_index/sessions-list.json`. A typo hides it without any warning.
- **Links break when a title changes.** The "Read details" link comes from `slugify(title)` (`index.html` ~L131), not from the file name, so editing a title breaks the link.
- **Home can't be edited.** The home content is hardcoded in `index.html`.
- **Pages can be duplicated.** The single pages are folder collections with `create: true`, so an editor can make a second "About".
- **Adding a page needs a developer**, because every page is hand-written HTML.
- **Markdown rendering is unreliable.** A homemade markdown parser is copy-pasted in three places, and it breaks lists.
- **No draft or preview.** Saving publishes straight to the live site.
- **The login system is going away.** It depends on Netlify Identity, which Netlify is winding down.

## Branch strategy

- `git checkout -b cms-sanity` from `main`. All work happens there.
- While the branch is open, `main` keeps Decap and the JSON files untouched, so the current editors can carry on.
- Netlify **branch deploy** for `cms-sanity`, so Lex can review it at a preview URL.
- Cutover: re-run the migration script for a final content sync, merge to `main`, then retire Decap.

## What editors will see in Sanity Studio (hybrid)

The sidebar is arranged by page, using Sanity's structure tool:

```
Site settings              ← single document: name, tagline, nav order, footer, socials
Pages
  ├ Home                   ← single document, its own fields
  ├ About                  ← single document, its own fields
  ├ Sessions page          ← single document: intro text and the labels for upcoming/past
  ├ …one entry per key page in the new IA…
  └ Other pages            ← flexible block-built pages, which editors can create
Sessions                   ← all events, sorted by date
People                     ← reusable bios (used by About and other pages)
```

- **Key pages are singletons.** Each one is a single, fixed document that can't be duplicated or deleted. It has fields made for that page, such as Home → hero text, featured session, intro. Editors see a form shaped like the page.
- **Other pages** use a block-based `page` type: text, image, gallery, sessions list, people, call to action. It has `showInNav` and a slug that is locked after publishing. New pages from the IA that don't need a custom layout go here.
- **Sessions:** title, slug (locked), start date/time, venue, city (London / Abuja / Online), image, rich-text body, booking link, `hidden` toggle. They are sorted by date automatically and split into upcoming and past, so **no manual index**.
- **Every field has a plain-English help line**, and the image alt-text field is required.
- Draft → Publish is built into Sanity, so nothing goes live until someone presses Publish.

> **Pending:** the exact list of key-page singletons and their fields depends on the new IA, which Lex will share. Pages with a distinctive layout become singletons. Simple text pages become "Other pages".

## Implementation steps

1. **Branch + Studio.** Create the `cms-sanity` branch. Run `npm create sanity@latest` into `studio/`. Schemas go in `studio/schemas/`: `siteSettings`, `session`, `person`, `page`, `blocks/*`, plus one file per key page (`homePage`, `aboutPage`, `sessionsPage`, …). Set up the structure in `studio/structure.ts` as above, with singletons restricted to publish and edit only (no create or delete). Deploy with `sanity deploy` to `future-inventions.sanity.studio`.
2. **Migration script** (`scripts/migrate-to-sanity.mjs`):
   - read `_sessions/*.json` and `_pages/*.json`, and the order in `_index/sessions-list.json`
   - upload the images in `images/` as Sanity assets
   - convert markdown → Portable Text with `marked` + `@sanity/block-tools`
   - create Home from the text hardcoded in `index.html`, and split the About bios into People
   - **keep the existing slugs**, so old `sessions.html?file=…` links still work
   - make the script safe to re-run (deterministic `_id`s), so it can be used for the final sync at cutover.
3. **Shared frontend module, `js/cms.js`** (ES module, no build step):
   - loads `@sanity/client` and `@portabletext/to-html` from a CDN
   - helpers: `getSettings()`, `getPage(type|slug)`, `getSessions()`, `renderSections()`
   - text is escaped, never put in as raw `innerHTML`
   - replaces the three copies of `parseMarkdown`.
4. **Frontend pages:**
   - nav and header come from Site settings
   - one HTML template per key page, each reading its singleton
   - a generic `page.html` for Other pages
   - `netlify.toml` rewrite `/:slug → /page.html 200`, so new pages get clean URLs with no code changes
   - `sessions.html` looks sessions up by slug
   - remove the stale `about.html` and the stray root `reclaiming-the-record-…json`.
   - The new IA's design and layout changes are built here.
5. **Preview (after launch).** A Studio "Preview" button that opens the page with draft content.
6. **Cutover + retire Decap.**
   - Do a final migration sync, then merge `cms-sanity` → `main`.
   - Remove `admin/`, the Identity widget, and `_sessions/`, `_pages/` and `_index/`.
   - Turn off Netlify Identity.
7. **Docs.** A one-page editor guide covering how to add a session, edit a page, add a page and put it in the nav, and publish. Rewrite `README.md` for developers.

## Verification
- Studio running locally (`npm run dev` in `studio/`):
  - singletons can't be duplicated
  - drafts don't appear on the site until published
  - every block type renders.
- Site served locally with `netlify dev`, so the rewrites work. Check every key page, the upcoming/past split, a session detail page, and a new Other page at `/its-slug`.
- Compare against the live site: all 24 sessions are present with the right images and dates, and old `sessions.html?file=<slug>` URLs still resolve.
- Review the Netlify branch deploy before merging.
- A non-technical collaborator adds a session and a new page using only the guide. Note where they get stuck.
