<script lang="ts">
	// Page title, description and social share tags.
	// `path` is the page's path on the site (e.g. "/work/rac"); `image` is a
	// path under /static. Share previews need absolute URLs, hence SITE_URL.
	const SITE_URL = 'https://www.zacme.ink';
	const SITE_NAME = 'Zach Rais-Norman';

	export let title: string;
	export let description: string;
	export let path = '/';
	export let image = '/og.png';
	export let imageAlt = 'Hi! My name is Zach. I’m an integrative designer, animator and developer.';

	$: url = SITE_URL + path;
	$: imageUrl = SITE_URL + image;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
</svelte:head>
