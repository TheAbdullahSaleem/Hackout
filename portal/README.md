# HACKOUT portal

The signed-in part of HACKOUT: **Dashboard**, **Projects** and **Shop**.
It uses the same look as the landing page (charcoal, safety orange, Bowlby One, Orpheus drawings).

```
portal/
  index.html        Dashboard
  projects.html     Projects (yours + Explore)
  shop.html         Shop + your orders
  css/portal.css    Styles (dark charcoal by default, light mode via the sun/moon button)
  js/config.js      Settings: API address, links, currency name
  js/api.js         Every data call goes through here
  js/rules.js       Submission rules (required fields, screenshot limits, confirmations)
  js/mock.js        Demo API with sample data (used while there are no keys)
  js/app.js         Shared header, sign-in, toasts, modals, helpers
  js/dashboard.js, js/projects.js, js/shop.js   One file per page
  server/           API server that holds the secret keys
```

## Links on GitHub Pages

The portal is published from the `main` branch with the rest of the site:

| Short link | Goes to |
| --- | --- |
| https://theabdullahsaleem.github.io/Hackout/app/ | Dashboard |
| https://theabdullahsaleem.github.io/Hackout/dashboard/ | Dashboard |
| https://theabdullahsaleem.github.io/Hackout/projects/ | Projects |
| https://theabdullahsaleem.github.io/Hackout/shop/ | Shop |

The short links are tiny redirect pages in `app/`, `dashboard/`, `projects/` and `shop/` at the repo root.
Any unknown address shows `404.html` (it uses `<base href="/Hackout/">`, so update that if the repo is renamed).

## Resetting

- **Reset demo data** (in the demo banner) restores the sample projects and orders.
- **Reset everything on this device** (in the account menu, top right) clears everything HACKOUT saved in
  the browser, including the theme choice, and starts fresh. With a real account it also signs you out;
  projects and orders on the account are not touched.

## Demo mode (today)

`js/config.js` has `apiBase: ''`, so the portal runs on sample data saved in your browser.
Everything works: create, edit, submit and delete projects; buy things in the shop; tick off the checklist.
A banner at the top says it's a demo, with a button to reset the sample data.

Open it through any local web server (opening the file directly works too):

```
cd Hackout
python -m http.server 5500
# then visit http://localhost:5500/portal/
```

## Going live (when the keys arrive)

1. **Slack app** at https://api.slack.com/apps: turn on *Sign in with Slack*, add the redirect URL
   `https://YOUR-API-DOMAIN/api/auth/callback`, and copy the client ID and secret.
2. **Hackatime** API key.
3. **Airtable** personal access token with `data.records:read` and `data.records:write`, and a base
   with the tables below.
4. In `portal/server`, copy `.env.example` to `.env` and fill everything in. Never commit `.env`.
5. Run the server (Node 18 or newer, no `npm install` needed):
   ```
   cd portal/server
   node server.js
   ```
   Check http://localhost:8787/api/health. It shows which parts are set up.
6. Host the server somewhere with HTTPS (Railway, Render, Fly.io, a VPS...) and set `PUBLIC_URL`
   and `FRONTEND_ORIGINS` to match.
7. Put the server's address in `portal/js/config.js` as `apiBase`. Demo mode turns off by itself.

Until a key is added, that part of the API answers with a clear "not set up yet" message instead of crashing.

## Airtable tables

Field names must match exactly (or change them in `server.js`).

**Users**: `Slack ID` (text), `Name` (text), `Email` (email), `Avatar` (URL), `Checklist` (long text)

**Projects**: `Name` (text), `Type` (single select: `software`, `hardware`), `Description` (long text),
`Repo URL` (URL), `Demo URL` (URL), `Screenshot` (attachment), `Hackatime Project` (text),
`Hours` (number), `Status` (single select: `draft`, `in_review`, `changes_requested`, `approved`),
`Plates Awarded` (number), `Review Note` (long text), `Agreed To Rules` (checkbox),
`Slack ID` (text), `Slack Handle` (text), `Created` (date), `Updated` (date), `Submitted` (date)

**Shop Items**: `Name` (text), `Description` (long text), `Price` (number), `Category` (single select),
`Image` (attachment) or `Image URL` (URL), `Stock` (number), `Active` (checkbox)

**Orders**: `Slack ID` (text), `Slack Handle` (text), `Item ID` (text), `Item Name` (text),
`Price` (number), `Status` (single select: `pending`, `shipped`, `cancelled`), `Created` (date)

## Submission rules

People can save drafts any time, but can only submit a project for review when it has
(following the usual Hack Club YSWS requirements):

- a description of at least 50 characters
- a link to public code (GitHub, GitLab...) with a README
- a demo link people can try (or, for hardware, a video of it working)
- an uploaded screenshot (PNG, JPG, WEBP or GIF, up to 5 MB; big images are shrunk before upload)
- a Hackatime project name, so hours count (software only)

They also tick four boxes: it's their own work, it fits the theme, the README explains it, and it hasn't
been submitted to another YSWS. The rules live in `js/rules.js` for the pages and are checked again in
`server/server.js`, so they can't be skipped. Screenshots are uploaded straight into the `Screenshot`
attachment field in Airtable.

## How plates work

Reviewers approve projects in Airtable and fill in `Plates Awarded` (and `Hours`).
Your balance = plates from approved projects − plates spent on orders that aren't cancelled.
The server always works out the balance itself before accepting an order, so it can't be faked
from the browser. The plate amounts and prices in demo mode are only examples.

## API

| Method | Path | What it does |
| --- | --- | --- |
| GET | /api/health | Which integrations are set up |
| GET | /api/auth/login | Start Sign in with Slack |
| GET | /api/auth/callback | Slack sends people back here |
| POST | /api/auth/logout | Sign out |
| GET | /api/me | You, your plates and checklist |
| POST | /api/me/checklist | Tick a checklist item |
| GET | /api/hours | Your Hackatime hours (total, this week, per day) |
| GET | /api/projects | Your projects |
| POST | /api/projects | New project |
| PATCH | /api/projects/:id | Edit a draft or a project that needs changes |
| POST | /api/projects/:id/screenshot | Upload or replace the screenshot |
| POST | /api/projects/:id/submit | Send it for review (rules + confirmations checked) |
| DELETE | /api/projects/:id | Delete a draft |
| GET | /api/explore | Approved projects from everyone |
| GET | /api/shop | Items for sale |
| GET | /api/orders | Your orders |
| POST | /api/orders | Buy an item |
