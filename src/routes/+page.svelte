<script>
	import { afterNavigate } from '$app/navigation';
	import Hero from '../lib/sections/Hero.svelte';
	import FigSection from '../lib/sections/FigSection.svelte';
	import ProjectSection from '../lib/sections/ProjectSection.svelte';
	import AboutSection from '../lib/sections/AboutSection.svelte';
	import ContactSection from '../lib/sections/ContactSection.svelte';
	import Seo from '#lib/components/Seo.svelte';

	// Use navigation state to force Hero remount
	let heroKey = 0;
	afterNavigate(({ type, to }) => {
		if (type !== 'enter' && to?.url.pathname === '/') {
			heroKey++;
		}
	});
</script>

<Seo
	title="Zach Rais-Norman · Designer, animator, developer"
	description="Zach Rais-Norman is an integrative designer, animator and developer in Brooklyn, NY. Selected client work and personal projects."
/>

<!-- not a <main>: the layout already wraps the page in one -->
<div id="main">
	{#key heroKey}
		<Hero />
	{/key}
	<FigSection />
	<ProjectSection />
	<AboutSection />
	<ContactSection />
</div>
