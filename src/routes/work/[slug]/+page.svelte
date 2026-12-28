<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import ContentBlock from '#lib/components/project/ContentBlock.svelte';
	import BackButton from '#lib/components/project/BackButton.svelte';
	import Seo from '#lib/components/Seo.svelte';

	export let data;
	const { client } = data;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);

		// Refresh ScrollTrigger after content loads to fix animation positioning
		const refreshTimer = setTimeout(() => {
			ScrollTrigger.refresh();
		}, 100);

		return () => clearTimeout(refreshTimer);
	});
</script>

<Seo
	title="{client.title} · Zach Rais-Norman"
	description={client.cardData?.body ?? client.subtitle}
	path="/work/{client.slug}"
/>

<div class="client-page">
	<div class="back-button-container">
		<BackButton />
	</div>

	<header class="client-header">
		<h1>{client.title}</h1>
		{#if client.subtitle}
			<p class="subtitle">{client.subtitle}</p>
		{/if}
	</header>

	<div class="content">
		{#each client.blocks as block, i (i)}
			<ContentBlock {block} />
		{/each}
	</div>
</div>

<style>
	.client-page {
		/* Same gutters as the home page's sections (see +layout.svelte), so the fixed
		   logo and menu button sit beside the content instead of on top of it. */
		width: var(--pagewidth);
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 1rem;
	}

	.back-button-container {
		padding-top: 2rem;
	}

	.client-header {
		margin-top: 3rem;
		margin-bottom: 3rem;
	}

	.client-header h1 {
		margin-bottom: 0.5rem;
	}

	.client-header .subtitle {
		font-size: 1.2em;
		opacity: 0.8;
		line-height: 1.5;
	}

	/* Room for the footer flower, which rises about 115px above the footer. */
	.content {
		margin-bottom: 9rem;
	}

	@media (max-width: 768px) {
		.back-button-container {
			padding-top: 1.5rem;
		}

		.client-header {
			margin-top: 2rem;
			margin-bottom: 2rem;
		}
	}
</style>
