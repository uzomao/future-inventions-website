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

- Check the password page, pages and redirects on the Netlify preview while logged in.
- Publishing without deploys is built but not yet live. In order: add `SANITY_WEBHOOK_SECRET` in Netlify, deploy `lex-wip`, point a Sanity webhook at `/.netlify/functions/sanity-publish` (see README), publish a test change, then remove the old "Sanity publish" build hook webhook.
- Watch credit use: each production deploy costs credits, and visits now use a little compute.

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

- Add team roles and Yaa's new bio in Sanity (About shows "Role to be added" until then).
- Two Digital Colonialism events had a broken link (`about:blank`) that the import drops; add the right address.
- Confirm The Studio description with Yaa and Uzoma.
- `_pages/work-with-us.json` has new wording; pulling that file from `upstream` would overwrite it.
- Eventbrite links missing on some events.
- Instagram section on the home page is still a placeholder.
- "Announcing Cycle Two" now shows in the home page's past events strip; hide it in Sanity if it shouldn't.
- Sanity: Events, Team, Hiring roles, pages and settings are set up. The Studio is online at https://future-inventions.sanity.studio. Still to do: invite Uzoma. All current pages have forms and are filled. A page builder ("New pages" in the Studio) is built; try it with a real page. After Uzoma's IA: editing the main menu and changes to the fixed pages (see `cms-plan.md` and `page-list-draft.md`).
