// Personal projects and other non-client work
// Note: Client data has been moved to clientDetails.js

// src: "./assets/Enterprise_HD.jpg", dimensions:
// alt: "The alt tag"
// tags: ["an array", "like", "this"], text ends up allcaps
// title: "A string", keep under 30ch
// body: "A string", keep under 120ch
// button:
//   txt: "check it out", no caps
//   href: "http://www.startrek.com"

export const personalProjects = [
	{
		src: './assets/' + 'gal-Megacorp.webp',
		alt: 'A thumbnail of the Megacorp website',
		tags: ['js', 'svelte', 'gamedesign'],
		title: 'Corpo Adventure',
		body: 'A silly game about climbing the ladder at a megacorporation.',
		button: {
			txt: 'play the demo',
			href: 'https://corpomega.vercel.app/'
		}
	},
	{
		src: './assets/' + 'gal-Mirepoix.webp',
		alt: 'The Mirepoix home page',
		tags: ['next.js', 'postgres', 'cooking'],
		title: 'Mirepoix',
		body: 'A recipe app for families: import recipes from a link or a photo, plan meals, and build shopping lists.',
		button: {
			txt: 'visit the site',
			href: 'https://mirepoix.vercel.app'
		}
	},
	{
		src: './assets/' + 'gal-StolenAntiquities.webp',
		alt: 'The Stolen Antiquities title screen',
		tags: ['react', 'maps', 'gamedesign'],
		title: 'Stolen Antiquities',
		body: 'A daily geography game: return ten objects from the Met’s collection to where they came from.',
		button: {
			txt: 'play the game',
			href: 'https://stolen-antiquities.com'
		}
	}
];
