<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<a href={resolve('/#clients')} class="back-link"> ← Back to work </a>

<style>
	.back-link {
		display: inline-block;
		text-decoration: none;
		color: inherit;
		margin-bottom: 2rem;
		opacity: 0.7;
		transition: opacity 0.2s ease;
	}

	.back-link:hover {
		opacity: 1;
	}
</style>
