# Portfolio site: notes for Claude

Personal portfolio for Carl-Victor Lidholm, a .NET developer who is rusty on React and
newly looking for work. Live at https://cvl98.github.io (repo `CVL98/CVL98.github.io`).
Explain things in plain language and don't assume he remembers tooling details.

## Layout
- `web/`: React + TypeScript + Vite site. Swedish by default, English toggle. Terminal theme.
- `worker/`: Cloudflare Worker + D1 database. Currently one demo feature, the "kudos" counter.
- `.github/workflows/deploy.yml`: builds `web/` and deploys to GitHub Pages on every push to `main`.

## Content: where to edit
All text lives in `web/src/content/sv.ts` and `en.ts`, typed by `types.ts`. Change both
languages together. Layout and components shouldn't need touching for content changes.
New section: add its id to `SectionId` and `SECTION_ORDER`, create a component in
`web/src/sections/`, register it in `web/src/App.tsx`, add strings to both language files.

## Preview before publishing
- `npm run dev:web` serves the site at http://localhost:5173.
- `npm run dev:api` serves the Worker at http://localhost:8787 with a local test database
  (separate from the real one). `web/.env.local` points the site at it. It is gitignored.
- Always show the preview and get a clear yes before committing and pushing.

## Deploying (two separate paths)
- **Site:** commit and push to `main`. GitHub Actions deploys in about a minute.
  The Worker URL reaches the build through the repo variable `API_URL` (not a secret).
- **Worker:** NOT deployed by Git. Run `npx wrangler deploy` in `worker/`. Database changes:
  add a file in `worker/migrations/`, then `npx wrangler d1 migrations apply portfolio-db --remote`.
  Allowed browser origins are `ALLOWED_ORIGINS` in `worker/wrangler.toml`.
- API: https://portfolio-api.carlvictor-lidholm.workers.dev (free Cloudflare plan).
  GitHub CLI and Wrangler are already logged in on this machine.

## Rules
- A push makes things public. Ask first and say exactly what will go out.
- Never commit secrets, `.env*` files (except `.env.example`) or `.dev.vars`.
- Keep private details off the site: no home address or phone number. Email and LinkedIn
  are deliberately public.
- Commits use the GitHub noreply address already configured in this repo. Don't switch it
  to his real email.
- Never rewrite or force-push history that is already pushed. Undo with `git revert`.
- Ask before deleting files or discarding uncommitted changes.
- Backend or paid-service ideas: say what it costs and needs before building. Stay on free tiers.

## Good to know
- Needs Node 22 or newer (current Wrangler requires it).
- On Windows, very deep folder paths can break the local D1 database (`SQLITE_CANTOPEN`).
- Git's "LF will be replaced by CRLF" warnings are harmless.
- The kudos counter hides itself if the API is unreachable, by design.
- The project card for this site states it was built with AI assistance. That wording is
  his call to keep or change.
