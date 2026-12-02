# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with SvelteKit showcasing design, animation, and development work. The site features extensive GSAP animations and is deployed via Vercel.

## Development Commands

**Development server:**

```bash
npm run dev
# or with browser auto-open
npm run dev -- --open
```

**Build:**

```bash
npm run build
```

**Preview production build:**

```bash
npm run preview
```

**Type checking:**

```bash
npm run check
# or in watch mode
npm run check:watch
```

**Linting and formatting:**

```bash
npm run lint
npm run format
```

**Testing:**

```bash
npm run test              # Playwright integration tests (currently none active)
```

## Critical Setup Requirements

**GSAP:** Uses the free public `gsap` package (all plugins incl. DrawSVGPlugin, Physics2DPlugin, GSDevTools are free since 3.13). No license token or private registry is needed.

**Stack:** Svelte 5 (components still in legacy non-runes syntax), SvelteKit 3, Vite 8, TypeScript 6, Node 22+. Kit 3 specifics:

- There is no `svelte.config.js`; adapter and preprocess are passed to `sveltekit({...})` in `vite.config.ts`.
- Use `#lib/...` imports (package.json `imports`), not `$lib`.
- Use `$app/state`, not `$app/stores`. Internal links use `resolve()` from `$app/paths` (lint rule).
- `{#each}` blocks need keys (lint rule).
- Don't run blanket `npm audit fix` without rebuilding; transitive bumps have broken the build before.

## Architecture

**Framework:** SvelteKit with TypeScript, adapter configured for Vercel deployment (vite.config.ts)

**Route structure:**

- `/` (src/routes/+page.svelte) - Main landing page composed of section components
- `/work/[slug]/+page.svelte` - Prerendered client case-study pages built from content blocks

**Component organization:**

- `src/lib/components/` - Reusable UI components (Button, SectionHead, IntersectionObserver, etc.)
- `src/lib/sections/` - Page sections (Hero, AboutSection, ProjectSection, FigSection, ContactSection)
- Components are composed on the main page in a specific order: Hero → FigSection → ProjectSection → AboutSection → ContactSection

**Content management:**

- Client work ("Selected Work"): `src/lib/content/clientDetails.js`. Each client has slug, title, subtitle, heroImage, cardData, and `blocks` (types rendered by `src/lib/components/project/ContentBlock.svelte`: stats, textImage, deliverables, gallery, link, fullBleed, video, outcomes, challenge, process, comingSoon). Each gets a `/work/[slug]` page.
- Personal projects: `src/lib/content/projectContent.js`, cards only (no detail pages), linking to demos.
- See HANDOFF.md for in-progress content work.

**Animation approach:**

- Heavy use of GSAP timelines with ScrollTrigger for scroll-based animations
- Premium plugins: DrawSVGPlugin (SVG stroke animations), Physics2DPlugin (particle effects), GSDevTools (development)
- Animations initialized in `onMount()` lifecycle hooks
- Key animated sections: Hero speech bubble sequence (src/lib/sections/Hero.svelte:11-426), Venn diagram with interactive icons (src/lib/components/VennAnimation.svelte)

**Styling:**

- Global styles in `src/routes/styles.css`
- Component-scoped styles using Svelte's `<style>` blocks
- CSS custom properties (--pagewidth, --border, --gray, --acct) for theming
- Typography: Vollkorn (serif), Shackleton (decorative), Adobe Typekit fonts

**SSR configuration:**

- GSAP is marked as `noExternal` in vite.config.ts to prevent SSR issues
- IntersectionObserver component handles lazy loading with SSR compatibility

**Static assets:**

- All images and SVGs in `/static/assets/`
- Referenced in components as `./assets/filename.ext`

## Important Patterns

**GSAP timeline pattern:**

```javascript
onMount(() => {
	gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

	const tl = gsap.timeline({ onComplete: callback });
	ScrollTrigger.create({
		trigger: '#element',
		animation: tl,
		start: 'top 60%'
	});
	// Build timeline...
});
```

**Intersection Observer lazy loading:**
Wrap content with `<IntersectionObserver once={true} let:intersecting>` and conditionally render expensive content when `{#if intersecting}`.

**Section spacing:**
All `<section>` elements get automatic margin-top: 13vh via global styles (src/routes/+layout.svelte:40).

## Deployment

- Production deployment: Auto-deploy from `main` branch to Vercel
- No manual deployment necessary
- Build adapter: `@sveltejs/adapter-vercel`

## Communication Style

**DO NOT use validation phrases like "You're absolutely right" or "That's correct" as boilerplate responses.** Only agree when you actually know something is correct. If you're guessing or uncertain, say so. Be honest about what you know and don't know. Avoid excessive praise or superlatives—stick to objective technical communication.
