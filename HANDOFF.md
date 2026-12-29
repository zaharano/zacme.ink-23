# Handoff: getting zacme.ink deploying again + finishing project pages

Last updated: 2026-12-28. Work happens on the `dev` branch; Vercel auto-deploys `main`.

## Goal

1. Get the site deploying safely on Vercel with a current stack. **(Done, pending Vercel settings and merge.)**
2. Replace links to Behance (the old Adobe-hosted case studies) with on-site project pages, and fill each with a modest amount of real content. **(Done for the four client pages; personal project cards remain.)**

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

### Content: status (updated 2026-12-28)

**Format decision (owner):** client pages are lean: a stats row, two or three sentences, an image gallery, and a link to the live site where there is one. No process write-ups, challenge/outcome sections or deliverables lists. Don't interview for backstory.

All four client pages are built in that format (`src/lib/content/clientDetails.js`) and now have full-size galleries:

- **Tribeca:** link to https://www.tribecaaesthetics.com plus four images captured from the live site (no design assets exist in the owner's Drive).
- **RAC:** six images. The site capture is fresh; the rest come from the owner's Drive (`Work Files/Portfolio/2020/RAC*`, `Client Work/RAC/Logo Control 2020`).
- **PEX:** nine images. Three are still the old 756px thumbnails (`gal-PEXOnboarding.png`, `gal-PEXatWork.png`, `gal-PEXvids.png`); no larger originals were found. They hold up at three columns.
- **LSF:** six images from `Work Files/Portfolio/2020/LSF`, `Portfolio/Mag Content` and `Portfolio/Book Content`.

Gallery images are 9:7 WebP, normally 1512x1176, so the grid rows stay even. Crop new ones to that ratio.

Dates and role titles on the client pages follow the owner's CV (July 2025 PDF): PEX 2017-2025, RAC 2020-2023, LSF 2010-2016. Tribeca is 2024-2026.

Behance links are gone, including the footer profile link.

Remaining gaps:

- **Personal project cards:** all three link to live sites: Corpo Adventure (corpomega.vercel.app), Mirepoix (mirepoix.vercel.app) and Stolen Antiquities (stolen-antiquities.com). Card images are captures of each site. Whence They Came has no card yet.
- **RAC:** optional link to the Figma brand guide, if it's public.
- `static/assets/birthAnnounceOriginal.jpg` (3.3 MB) is unused but publicly served; ask the owner before deleting.
- `gal-Ghosh.png` / `gal-Ghosh2.png` are unused (Ghosh isn't in the project list; ask before using).

### Launch hygiene (done)

- `src/lib/components/Seo.svelte` sets title, description, canonical and share tags per page; the share image is `static/og.png`. The canonical host is `https://www.zacme.ink`.
- `src/routes/+error.svelte` is the 404/error page.
- `.claude/worktrees` is ignored by git, Prettier and ESLint (agent worktrees live there).

### QA sweep (2026-12-28, Chromium only)

Fixed and merged: pages opening part-way down after navigation, header and menu overlapping work-page content, menu links dead on work pages, menu keyboard support, gallery tiles flickering, layout shift from gallery images, leaked ScrollTriggers, the About photo gap, footer placement on short pages.

Known and not fixed:

- Hero: during the "developer" step the opening code tag overlaps "and" at 390, 768 and 1920 wide (`.code-open { left: -23% }` in `src/lib/sections/Hero.svelte`).
- `Button.svelte` is `a > button` and `ProjectCard.svelte` nests `button > a > button`. Invalid HTML; works in Chromium, untested in Safari and Firefox.
- Stat cards wrap 3+1 between about 950 and 1150px wide.
- No `prefers-reduced-motion` handling outside the gallery.
- Every section heading is an `<h1>`; `id="ability"` is duplicated in `AbilityAnimation.svelte`.
- Nothing has been checked in Safari, Firefox or on a real phone.

### Optional tech follow-ups

- `svelte-click-outside` triggers a harmless "missing exports condition" warning in dev; could be replaced with a small action.
- Components could be migrated to Svelte 5 runes gradually; not required.
- Playwright is installed but has no active tests.

## Finishing up

When content is done: run `npm run lint && npm run check && npm run build`, eyeball `npm run preview`, then open a PR `dev` → `main`. Merging deploys.
