# To do: new Future Inventions site

## Images at scale (the site is very image heavy)

For now: run `python3 tools/make-webp.py` after adding images, then commit the results.

To decide:
- Where images live and are resized. Sanity's image service can resize and convert on request; Netlify's Image CDN is the other option to compare.
- Serve several sizes per image, so phones get smaller files.
- Upload guidance for editors: largest size, preferred formats, image descriptions.
- Check storage and traffic limits on the chosen plan as the library grows.
- Whether to keep large originals in git.

## Netlify

- Preview `astro` on Netlify (branch deploy) and check the password page, pages and redirects before it replaces `lex-wip`.
- Watch credit use: each production deploy costs credits.

## Before launch (before `lex-wip` replaces `main`)

- Remove the password check (`netlify/edge-functions/password.js`) and the `PREVIEW_PASSWORD` setting in Netlify.
- Remove the search blocks: the `X-Robots-Tag` header in `netlify.toml` and the `noindex` tag in `src/layouts/Base.astro`.
- Remove the "work in progress" labels and "(preview)" in page titles.
- Test the redirects for old addresses in `netlify.toml` (`sessions.html?file=…`, `projects/…html`, `artworks`).
- Have a way for editors to publish. The old Decap CMS (`admin/`) was removed from this branch.

## Before sharing widely

- Check that recognisable people in photos are happy to appear.
- Confirm the content tagged "Idea · not confirmed" with the co-founders.
- Confirm the Awoma web licence, and Adinkra meanings with an adviser.

## Open call poster

- Poster address: `future-inventions.net/lab`. Until launch the live site (`main`) needs a `_redirects` file containing `/lab /projects/the-lab.html 302` (ask Uzoma), and its Lab page needs the open call details.

## Content

- Add team roles and Yaa's new bio once editors can publish (About shows "Role to be added").
- Confirm The Studio description with Yaa and Uzoma.
- `_pages/work-with-us.json` has new wording; pulling that file from `upstream` would overwrite it.
- Eventbrite links missing on some events.
- Instagram section on the home page is still a placeholder.
- Set up Sanity, starting with Team and Events; the other pages after Uzoma's IA (see `cms-plan.md` and `page-list-draft.md`).
