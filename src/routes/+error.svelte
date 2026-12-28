<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button.svelte';
</script>

<svelte:head>
	<title>{page.status} · Zach Rais-Norman</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="error-page">
	<p class="status sc">Error {page.status}</p>
	<h1>
		{#if page.status === 404}
			There’s nothing here.
		{:else}
			Something went wrong.
		{/if}
	</h1>
	<p>
		{#if page.status === 404}
			That page doesn’t exist, or it moved when the site was rebuilt.
		{:else}
			{page.error?.message ?? 'Please try again in a moment.'}
		{/if}
	</p>
	<div class="actions">
		<Button txt="back to the start" href={resolve('/')} />
	</div>
</section>

<style>
	.error-page {
		max-width: 40rem;
		margin: 0 auto;
		padding: 18vh 1.5rem 10vh;
		text-align: center;
	}

	.status {
		color: var(--acct);
		letter-spacing: 2px;
		margin-bottom: 0.5rem;
	}

	h1 {
		margin: 0 0 1rem;
	}

	.actions {
		display: flex;
		justify-content: center;
		margin-top: 2rem;
	}
</style>
