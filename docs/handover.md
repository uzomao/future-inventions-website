# Handover: the new Future Inventions website

For Uzoma. The new site will be at https://future-inventions.net/. It is on the `lex-wip` branch. `main` is still the current live site and has not been changed.

## How it works

- **Content** (words, pictures, events, team, roles) is edited in Sanity: https://future-inventions.sanity.studio. Press Publish and the site updates a few seconds later. No deploy.
- **Design and code** live in this repo. Changing them means a push and a Netlify deploy.

## Who looks after what

| What | Who |
|---|---|
| Domain and Netlify hosting | Uzoma |
| This GitHub repo | Uzoma (Lex can also push) |
| Sanity content | Both, as Administrators |

## Step 1: try it without touching the live site

**Uzoma, in Netlify** (the project that hosts the current site):

1. Project configuration → Build & deploy → Continuous deployment → Branches and deploy contexts. Add `lex-wip` as a branch deploy.
2. Project configuration → Environment variables. Add `SANITY_WEBHOOK_SECRET`, available to branch deploys. Lex will send the value privately. Never put it in the repo.
3. Deploy the `lex-wip` branch and send Lex its address. It looks like `https://lex-wip--<site-name>.netlify.app`.

The build settings are already in `netlify.toml`, so there is nothing else to set.

**Lex, in Sanity** (sanity.io/manage → the project):

1. Members: invite Uzoma as Administrator.
2. API → Webhooks: point the webhook at `https://<branch address>/.netlify/functions/sanity-publish`, with the same secret.

**Then test together:** change a few words in the Studio, press Publish and refresh the branch address. If nothing changes, the webhook's delivery log in Sanity shows why (401: the secrets differ; 503: Netlify has no secret).

## Step 2: launch, when you are both happy

First:

- Work through "Before launch" in [todo.md](todo.md), including letting search engines back in.
- Check the placeholder wording in Sanity, and that people in photos are happy to appear.
- Check `main` for anything added to the old site that still needs copying into Sanity.

Then:

1. Merge `lex-wip` into `main`. This replaces the current site and its old editor.
2. Point the Sanity webhook at `https://future-inventions.net/.netlify/functions/sanity-publish`.
3. Publish a test change, and try a few old links, including https://future-inventions.net/lab (the open call poster address).

If something is wrong, Netlify can publish the previous deploy again from the Deploys page.

## Good to know

- The Instagram pictures on the home page come through Behold (behold.so). Ask Lex to share or move that account.
- On Netlify's credit plans, each live (production) deploy costs 15 credits. Branch deploys cost none to build. Running out of credits pauses the site.
- Lex's preview at future-inventions-preview.netlify.app can be deleted once yours works.
- More detail for developers is in [README.md](../README.md).
