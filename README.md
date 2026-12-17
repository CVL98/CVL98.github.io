# Personal portfolio

React + TypeScript + Vite frontend (`web/`) and a small Cloudflare Worker + D1 backend (`worker/`).
Swedish by default, English toggle. All placeholder content is obvious on purpose.

## Where to edit your content

Only these two files, no layout changes needed:

- `web/src/content/sv.ts`: Swedish
- `web/src/content/en.ts`: English

Both must match the shape in `web/src/content/types.ts`; TypeScript flags anything missing.

## Run locally

```powershell
npm install
npm run dev:web     # site on http://localhost:5173
npm run dev:api     # API on http://localhost:8787 (local D1, no Cloudflare account needed)
```

Copy `web/.env.example` to `web/.env.local` so the site knows the API URL. Without it, the
backend widgets (the kudos counter) simply stay hidden.

Notes:
- Use a current Node LTS (22 or newer): current Wrangler does not run on Node 20.
- Windows has a path-length limit. In a very deeply nested folder the local D1 can fail with
  `SQLITE_CANTOPEN`; use a shorter folder or `wrangler dev --persist-to C:\pf-state`.

## How to add a feature that uses the backend

The kudos counter is the template:

1. **Worker**: add a route in `worker/src/index.ts` (the `routes` table) and, if needed, a new file in `worker/migrations/`.
2. **Client**: add a typed function in `web/src/api/client.ts`.
3. **UI**: add a component and use it from a section. Hide it when `apiEnabled` is false or a call fails.

To add a whole new page section: add its id to `SectionId` and `SECTION_ORDER`, create a component in
`web/src/sections/`, register it in `web/src/App.tsx`, and add its strings to both language files.

## Deploying

Both parts are already live (see `CLAUDE.md` for the addresses).

- **Site:** push to `main`. `.github/workflows/deploy.yml` builds `web/` and publishes it to
  GitHub Pages (repo `CVL98/CVL98.github.io`). The Worker's address is passed to the build through
  the repository variable `API_URL`.
- **Worker:** not deployed by Git. Run `npx wrangler deploy` inside `worker/`. For database
  changes add a file in `worker/migrations/`, then run
  `npx wrangler d1 migrations apply portfolio-db --remote`.

First-time setup from scratch would be `wrangler login`, `wrangler d1 create portfolio-db`
(paste the id into `worker/wrangler.toml`), set your real `ALLOWED_ORIGINS`, migrate, deploy,
then set `API_URL`.

Nothing in this repo is secret. Never commit `.env*` files (except `.env.example`) or `.dev.vars`.
