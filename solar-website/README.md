# Surya Sakti public website (MERN)

MongoDB + Express + React (Vite) + Node.

## Folders

```
server/                     Express API + MongoDB models
web/shared-ui/              Header, Footer, Button, Input, Table, Dialog, LoginGuard, API helper, JWT helper
web/public-website/         The public site (Home, Services, Rebate and Eligibility)
```

## Run it

Needs Node 18 or newer. MongoDB is optional while developing: without it the site uses built-in sample data and enquiries are kept in memory only.

```
npm run install-all
npm start
```

- Website: http://localhost:5173
- API health check: http://localhost:5000/api/health  ->  { "status": "ok" }

To use MongoDB, start it locally (or put an Atlas link in `server/.env` as `MONGO_URI`). The Home and Services content is saved to the `home` and `services` collections on first start. `npm run seed --prefix server` resets it.

## API

| Method | Address | What it does |
|---|---|---|
| GET | /api/health | `{ status: "ok" }` |
| GET | /api/public/pages | Home + Services + Rebates content (add `?page=home`, `?page=services` or `?page=rebates`) |
| POST | /api/public/enquiries | Saves an enquiry. Errors come back as `{ message: "..." }` |

## Test checklist (Week 1)

Do each on a phone-width window (about 390 px) and on desktop.

- Home opens, loading text shows, then banner, highlights, stats, services, steps, form.
- Stop the API and reload: error message with "Try again" button appears. Start the API and press it: page loads.
- Form: empty submit shows field errors; bad phone and bad email show errors; valid submit shows the thank-you message and clears the form.
- Offer pop-up appears 30 seconds after Home loads (once per browser session).
- Install bar appears after scrolling down on Home; the X hides it.
- Services: five services show; "Enquire" opens a pop-up with that service pre-selected; Escape or the X closes it; table shows on desktop and as cards on phone.
- Week 2: each service has a detail page; Rebates explains program checks; the eligibility form validates contact/location details and submits a review request.
- Menu button works on phone; unknown address shows "Page not found".

## Push to GitHub (Task 10)

```
git init
git checkout -b web/public-website-week1
git add .
git commit -m "feat: public website home and services pages"
git remote add origin <your repo link>
git push -u origin web/public-website-week1
```
Then open a pull request to `develop`. `.gitignore` already keeps `.env`, `node_modules` and service-account files out. Before pushing, check that `git status` shows no `.env`.

## Notes

- `LoginGuard` and the JWT helper are ready in `web/shared-ui` for later pages. Home and Services are open to everyone and do not use them.
- Company name, phone and address are in `web/public-website/src/config.js`.
