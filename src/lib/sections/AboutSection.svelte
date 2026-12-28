<script>
	import SectionHead from '../components/SectionHead.svelte';
	import IntersectionObserver from '../components/IntersectionObserver.svelte';
</script>

<section>
	<IntersectionObserver once={true} let:intersecting top={500}>
		<SectionHead id="about" text="About Me" />
		<div id="biorow">
			<div id="imgwrapper">
				{#if intersecting}
					<img src="./assets/me@2x.jpg" alt="Me" />
				{/if}
			</div>
			<div class="bio">
				<p>
					I'm from Oakland, CA, currently living in Brooklyn, NY. I have a background in editorial
					and non-profit design, as well as a fair amount of digital marketing type stuff. These
					days I'm freelancing on interactive design and development projects, as well as some print
					and branding work.
				</p>
				<p>
					I love computers, technology, and code. I spend free time playing with creative coding to
					find weird ways to bring my ideas to life.
				</p>
				<p>I also enjoy cooking, soccer, going to museums, and trashy genre fiction.</p>
			</div>
		</div>
	</IntersectionObserver>
</section>

<style>
	p {
		text-align: left;
	}

	section {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 50vh;
	}

	#biorow {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	#biorow > div {
		min-width: 40%;
	}

	#imgwrapper {
		display: flex;
		border: var(--border);
		border-bottom: 4px solid var(--gray);
		border-radius: 10px;
		overflow: hidden;
		box-sizing: border-box;
		margin-right: 3rem;
		min-height: 500px;
		align-self: stretch;
	}

	#imgwrapper > img {
		/* The wrapper is a flex container so the photo stretches to its full height.
		   (height: 100% only worked in the side-by-side layout; stacked, the wrapper's
		   height is just a min-height, and the photo left an empty band below itself.) */
		width: 100%;
		min-width: 0;
		object-fit: cover;
		aspect-ratio: 3/2;
	}

	@media (max-width: 1000px) {
		#biorow {
			flex-direction: column;
		}
		#imgwrapper {
			margin-left: 3rem;
			margin-bottom: 2rem;
		}
	}

	@media (max-width: 500px) {
		#imgwrapper {
			margin-left: 1rem;
			margin-right: 1rem;
			margin-bottom: 1rem;
			min-height: 300px;
		}
	}
</style>
