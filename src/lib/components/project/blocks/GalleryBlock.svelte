<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	export let data: {
		images: Array<{ src: string; alt: string }>;
		columns?: number;
	};

	const columns = data.columns || 3;
	let container: HTMLElement;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		// Staggered fade up on scroll, for tiles that start out below the viewport.
		// They are hidden here, up front. Hiding them in onEnter (gsap.from) made a tile
		// that was already peeking into view vanish and then fade back in, and anything
		// visible on load is simply left alone.
		const tiles = gsap.utils
			.toArray<HTMLElement>('.gallery-item', container)
			.filter((tile) => tile.getBoundingClientRect().top >= window.innerHeight);
		if (!tiles.length) return;

		gsap.set(tiles, { opacity: 0, y: 60 });

		const triggers = ScrollTrigger.batch(tiles, {
			onEnter: (elements) => {
				gsap.to(elements, {
					opacity: 1,
					y: 0,
					stagger: 0.15,
					duration: 0.8,
					ease: 'power2.out',
					clearProps: 'opacity,transform'
				});
			},
			// clamp() keeps the start within the page's scroll range, so a tile near the
			// bottom of a short page can't be left hidden
			start: 'clamp(top 80%)',
			once: true
		});

		return () => {
			triggers.forEach((trigger) => trigger.kill());
		};
	});
</script>

<div class="gallery-block" bind:this={container}>
	<div class="gallery" style="--columns: {columns}">
		{#each data.images as image (image.src)}
			<div class="gallery-item">
				<img src={image.src} alt={image.alt} />
			</div>
		{/each}
	</div>
</div>

<style>
	.gallery-block {
		margin: 3rem auto;
		max-width: 1400px;
		padding: 0 1rem;
	}

	.gallery {
		display: grid;
		grid-template-columns: repeat(var(--columns), 1fr);
		gap: 1.5rem;
	}

	.gallery-item {
		border: var(--border);
		border-bottom: 4px solid var(--gray);
		border-radius: 10px;
		overflow: hidden;
		box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.1);
		background: white;
	}

	.gallery-item img {
		width: 100%;
		height: auto;
		/* Reserve the tile's height before the image loads (the gallery images are 9:7,
		   756x588 or a multiple of it).
		   Without this the page is too short when SvelteKit restores scroll on back/forward.
		   `auto` lets an image with a different shape use its own ratio once it has loaded. */
		aspect-ratio: auto 756 / 588;
		display: block;
		transition: transform 0.3s ease;
	}

	.gallery-item:hover img {
		transform: scale(1.05);
	}

	@media (max-width: 900px) {
		.gallery {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 600px) {
		.gallery {
			grid-template-columns: 1fr;
		}
	}
</style>
