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

### Content: progress log (interview rounds)

Source material: the Behance pages can't be fetched from the cloud container (JS bot check), so the owner pastes their text into the chat. Each client is spread across several Behance pages; the on-site page consolidates them. Behance text is the source of truth over the older drafted copy.

- **RAC: done** (Round 2). Rewritten from the Behance pages "Rent-A-Christmas Website" (2024) and "Rent-A-Christmas Illustrations" (2020). Blocks: stats, about, Askew illustration style (gal-RACbuses), brand library (gal-RACvalues), challenge/solution (headless Shopify + Sanity, Hydrogen/Remix, TS, Tailwind), design (gal-RACsite), "Under the Hood" deliverables, gallery (style guide + RAC_STYLE), and a "Visit the site" link. Dropped the Behance button and the unsupported claims ("streamlined checkout", "blog"). Open: the owner has a Figma brand-guide prototype link; ask whether it's public and should be linked.
- **PEX: first pass done** (Round 2). Rewritten from the Behance pages "PEX Onboarding", "PEX@Work" and "PEX in the Physical World" (all 2021). Blocks: stats, about, onboarding challenge/approach, PEX@Work (gal-PEXatWork), outcomes (4× KB traffic and 18 videos are the owner's own figures), email/marketing design system, physical branding (gal-PEXSpaces.jpg), "Across the Years" deliverables (incl. the owner-confirmed research / prototypes / React / accessibility items), gallery (gal-PEXcard, gal-PEXcompsMocks, gal-PEXvids). Removed the Behance buttons. Unconfirmed: the years `2018-2023` (start may be 2017) and the role label. The owner hasn't pasted the "PEX Card Comps and Mockups" Behance page; the card gallery has alt text only.
- **Next: the owner wants help telling the longer story of RAC and PEX** (years of work, much of it not on Behance). Interview questions are in flight; fold the answers into both pages.
- Fixed a latent bug: OutcomesBlock and ProcessBlock cards stayed at `scale(0)` because a CSS `transition: transform` fought GSAP's `from` tween. The hover lift now uses the `translate` property, plus `clearProps`.
- **Owner answers so far:** Tribeca = regenerative aesthetics (plastic surgery), new Webflow site and help with a rebrand, 2024–2026, skills brand strategy / web design / web dev, site is live (URL not yet given), outcome "increased traffic and client uptake" (no numbers). PEX ≈ 2017/18–2023 (start year unconfirmed), and all listed deliverables are confirmed. LSF = a (now defunct) science-history nonprofit telling the story of the life sciences and biotech, and its deliverables are confirmed.

### Content: open questions for the owner (Round 1, unanswered)

**Tribeca Aesthetics** (currently placeholder image + "coming soon")

1. Who is the client and what did they need, in a sentence or two?
2. What did you do (brand identity, website, marketing materials, other)? Proudest piece?
3. If you built the site, what stack?
4. Placeholder says 2024 and "Designer & Developer". Correct?
5. Is the site live / should we link it? Any outcome worth mentioning (launch, bookings, traffic, even roughly)?
6. Images: none in the repo. Need 2–3 (logo, site screenshots, mockups) dropped into `static/assets/`.

**Fact-check existing copy** (it reads as drafted, possibly by AI, and has specifics that may be invented)

- RAC: "500+ holiday decoration items", "Shopify + Sanity CMS", 2020–2025.
- PEX: 2020–2021; did the owner actually do "user research and usability testing" and "production-ready React components"?
- LSF: "8 quarterly magazine issues (60+ pages each)", 2016–2018.

### Content: later rounds

- Round 2+: go deeper on RAC, PEX, LSF one at a time (what they did, outcome, which images to show).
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
