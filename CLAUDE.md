# Portfolio site: handoff notes for Claude

Personal portfolio for Carl-Victor Lidholm, a .NET developer who is rusty on React and
newly looking for work. He also uses it to see how far he can get by having Claude build.
Explain things in plain language and don't assume he remembers tooling details.

**Live:** https://cvl98.github.io (repo `CVL98/CVL98.github.io`, branch `main`)
**API:** https://portfolio-api.carlvictor-lidholm.workers.dev (Cloudflare Worker + D1, free plan)

## Current state (December 2026)
Everything below is built, deployed and working:
- Sections: intro with photo, About, Experience, Education, Skills, Projects, Contact.
- Swedish by default, English toggle (choice saved in the browser). Terminal-style theme,
  dark with a light variant that follows the system setting.
- Real CV content (no home address or phone number on purpose; email and LinkedIn are public).
- Projects: a Fortnox invoice-automation proof of concept (from his LinkedIn, no code to link)
  and this website (links to its source). Shown in an animated carousel
  (`web/src/components/Carousel.tsx`: scroll-snap, swipe, arrows, dots, no autoplay).
- Intro photo: `web/src/assets/profile.jpg`, taken from his CV. Swap the file to change it.
  The alt text is in the content files (`hero.photoAlt`).
- "Kudos" counter in Contact: the demo of the backend pattern. It hides itself if the API
  is unreachable. The live counter is separate from the local test database.
- GitHub link and LinkedIn link in Contact. Static page title and Open Graph tags are in
  `web/index.html` (kept in sync by hand with `meta` in the content files).

## Layout
- `web/`: React + TypeScript + Vite site.
- `worker/`: Cloudflare Worker + D1 database (routes in `worker/src/index.ts`, schema in `worker/migrations/`).
- `.github/workflows/deploy.yml`: builds `web/` and deploys to GitHub Pages on every push to `main`.

## Content: where to edit
All text lives in `web/src/content/sv.ts` and `en.ts`, typed by `types.ts`. Change both
languages together. Layout and components shouldn't need touching for content changes.
New section: add its id to `SectionId` and `SECTION_ORDER`, create a component in
`web/src/sections/`, register it in `web/src/App.tsx`, add strings to both language files.
New backend feature: copy the kudos pattern (Worker route, function in `web/src/api/client.ts`,
component that hides itself when `apiEnabled` is false or a call fails).

## Preview before publishing
- `npm install` once, if `node_modules` is missing.
- `web/.env.local` (gitignored, may need recreating from `web/.env.example`) holds
  `VITE_API_URL=http://localhost:8787`.
- `npm run dev:web` serves the site at http://localhost:5173.
- `npm run dev:api` serves the Worker at http://localhost:8787 with a local test database
  (separate from the real one; its files live in the gitignored `worker/.wrangler`).
- Always show the preview and get a clear yes before committing and pushing.
- Working style that has worked well: build on a `feature/...` branch, preview, then merge
  fast-forward into `main` and push once he approves. Delete the merged branch.
- When finished, stop the servers you started and check ports 5173/8787 are closed.

## Deploying (two separate paths)
- **Site:** commit and push to `main`. GitHub Actions deploys in about a minute.
  The Worker URL reaches the build through the repo variable `API_URL` (not a secret).
- **Worker:** NOT deployed by Git. Run `npx wrangler deploy` in `worker/`. Database changes:
  add a file in `worker/migrations/`, then `npx wrangler d1 migrations apply portfolio-db --remote`.
  Allowed browser origins are `ALLOWED_ORIGINS` in `worker/wrangler.toml`.
- GitHub CLI (`gh`) and Wrangler are logged in on this machine (as `CVL98` and his Cloudflare
  account). If a login has expired he must redo it himself: `gh auth login --web`,
  `npx wrangler login`. Never enter or ask for his passwords.
- Verify after deploying: check the Actions run, then fetch the live page or its JS bundle.

## Rules
- A push makes things public. Ask first and say exactly what will go out.
- Never commit secrets, `.env*` files (except `.env.example`) or `.dev.vars`.
- Keep private details off the site: no home address or phone number. Ask before adding
  any new personal data or photos.
- Commits use the GitHub noreply address already configured in this repo. Don't switch it
  to his real email.
- Never rewrite or force-push history that is already pushed. Undo with `git revert`.
- Ask before deleting files or discarding uncommitted changes.
- Backend or paid-service ideas: say what it costs and needs before building. Stay on free tiers.
  Cloudflare Workers can't run C#; Azure or similar would need a card, so ask first.
- Don't claim things about his experience that his CV or LinkedIn don't say.

## Ideas he liked or asked about (not built yet)
- Interactive terminal in the theme (type `skills`, `projects`, ...).
- Downloadable CV as PDF in both languages.
- Screenshots or an image gallery for the website project card (the carousel can be reused).
- Put the site address on his LinkedIn profile and CVs (his own step).
- Contact form, guestbook or AI chat only after discussing cost, spam and privacy.

## Good to know
- Needs Node 22 or newer (current Wrangler requires it); he has Node 26.
- On Windows, very deep folder paths can break the local D1 database (`SQLITE_CANTOPEN`).
- The deploy tool will not delete `C:\pf-state` (a leftover local test database from an
  early workaround). It is safe for him to delete by hand.
- Git's "LF will be replaced by CRLF" warnings are harmless.
- When committing from PowerShell, write the message to a file and use `git commit -F`;
  inline multi-line messages broke once.
- The project card for this site states it was built with AI assistance. That wording is
  his call to keep or change.
