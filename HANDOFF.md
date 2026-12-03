# Handoff: getting zacme.ink deploying again + finishing project pages

Last updated: 2026-12-03. Work happens on the `dev` branch; Vercel auto-deploys `main`.

## Goal

1. Get the site deploying safely on Vercel with a current stack. **(Done, pending Vercel settings and merge.)**
2. Replace links to Behance (the old Adobe-hosted case studies) with on-site project pages, and fill each with a modest amount of real content. **(In progress.)**

## Done so far (on `dev`)

- `f38060a` Switched GSAP to the free public `gsap` package (no more private registry or `GS_TOKEN`). Removed unused deps (sharp, sharp-cli, ffmpeg, confetti, fontsource, adapter-auto, vitest).
- `4170b13` Upgraded to Svelte 5.60, SvelteKit 3.4, Vite 8.4, TypeScript 6, adapter-vercel 7. Config moved into `vite.config.ts`; `$lib` → `#lib`; `$app/stores` → `$app/state`. Components remain in legacy (non-runes) syntax.
- `8635f4c` Lint fixes for new rules (each-block keys, `resolve()` links), expanded self-closing tags, Prettier pass, plus the owner's hero copy edits ("developer.", new ability feed list).
- `npm audit`: 0 vulnerabilities. `npm run lint`, `npm run check`, `npm run build` all pass; all routes prerender.
- Note: the GSAP token was never committed; every `.npmrc` version used `${GS_TOKEN}`. Nothing to revoke.

## Still to do

### Owner actions in Vercel (can't be done from code)

- Delete the `GS_TOKEN` environment variable.
- Make sure the project's Node.js version is 22.x or later.
- Production branch should be `main`.

### Visual check

- Run `npm run dev` and confirm the animations still look right after the upgrade: hero speech bubble, Venn diagram, ability feed, mobile menu, header fade, and the hero remount when navigating back home from a `/work/` page. A headless smoke test found no errors, but timing and positions haven't been checked by eye.

### Content: decisions already made

- Section headings stay as they are: **"Selected Work"** (clients) and **"Personal Projects"**.
- **Client work** (each gets a `/work/[slug]` page, data in `src/lib/content/clientDetails.js`): Tribeca Aesthetics, Rent-A-Christmas (RAC), PEX, Life Science Foundation (LSF).
- **Personal projects** are **cards only**, no detail pages (data in `src/lib/content/projectContent.js`): Corpo Adventure / "corposim" (demo at https://corpomega.vercel.app/), Stolen Antiquities, Mirepoix (WIP food app), and maybe Whence They Came (WIP game).
- All the external case-study links are Behance (`behance.net/gallery/...`), plus the Behance profile link in `src/lib/components/Footer.svelte`. No `myportfolio.com` links were found.

### Content: status

**Format decision (owner):** client pages are lean: a stats row, two or three sentences, an image gallery, and a link to the live site where there is one. No process write-ups, challenge/outcome sections or deliverables lists. Don't interview for backstory.

All four client pages are built in that format (`src/lib/content/clientDetails.js`). Behance buttons are removed.

Remaining gaps (fill them when the owner provides them; don't ask for more than this):

- **Tribeca:** live site URL (then add a `link` block), screenshots for `heroImage` / `cardData.src` / a gallery (currently `ph.svg`).
- **PEX:** start year is unconfirmed (owner said 2017 or 2018; page says 2018).
- **RAC:** optional link to the Figma brand guide, if it's public.

### Content: later rounds

- Then the personal project cards: title, one-line description (under ~120 chars), tags, image, link/button text for each. Stolen Antiquities and Mirepoix currently use the placeholder `ph.svg` and `href: '#'`. Whence They Came has no card yet.
- Decide whether to keep the Behance links as secondary "View on Behance" buttons or drop them.

### Content cleanup already spotted

- PEX and LSF `cardData` still have Behance `button`s; cards now link to the on-site page, so these are likely dead data.
- Tribeca `cardData.button.href` is `'#'`.
- Unused images in `static/assets/` that could fill galleries: `gal-RACbuses`, `gal-RACvalues`, `RAC_STYLE`, `gal-PEXcard`, `gal-PEXvids`, `gal-PEXatWork`, `gal-PEXcompsMocks`, `gal-LSFbook`, `gal-Ghosh`, `gal-Ghosh2` (Ghosh isn't in the project list; ask before using).
- Duplicates to delete: `gal-LSFbook copy.webp`, `gal-RACbuses copy.webp`, `gal-RACStyleGuide copy.webp` (check they're unreferenced first).

### Optional tech follow-ups

- `svelte-click-outside` triggers a harmless "missing exports condition" warning in dev; could be replaced with a small action.
- Components could be migrated to Svelte 5 runes gradually; not required.
- Playwright is installed but has no active tests.

## Finishing up

When content is done: run `npm run lint && npm run check && npm run build`, eyeball `npm run preview`, then open a PR `dev` → `main`. Merging deploys.
