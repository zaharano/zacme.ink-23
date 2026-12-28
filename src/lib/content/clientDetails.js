// Client portfolio details
// Each page showcases all work done for a specific client

export const clientDetails = {
	tribeca: {
		slug: 'tribeca',
		title: 'Tribeca Aesthetics',
		subtitle: 'Rebrand and website',
		heroImage: '/assets/gal-TribecaHome.webp',
		cardData: {
			src: './assets/gal-TribecaHome.webp',
			alt: 'The Tribeca Aesthetics website home page',
			tags: ['branding', 'webdev'],
			body: 'A rebrand and new Webflow website for a center for regenerative aesthetics.'
		},
		blocks: [
			{
				type: 'stats',
				data: {
					domain: 'Regenerative Aesthetics',
					year: '2024-2026',
					role: 'Designer & Developer',
					skills: ['Brand Strategy', 'Web Design', 'Web Development']
				}
			},
			{
				type: 'textImage',
				data: {
					text: '<p>Tribeca Aesthetics is a center for regenerative aesthetics. I helped with their rebrand and designed and built their new website in Webflow, which increased site traffic and brought in new clients.</p>'
				}
			},
			{
				type: 'gallery',
				data: {
					images: [
						{
							src: '/assets/gal-TribecaHome.webp',
							alt: 'The Tribeca Aesthetics home page: a hero reading “Premiere center for regenerative aesthetics”'
						},
						{
							src: '/assets/gal-TribecaDoctor.webp',
							alt: 'The “Meet the doctor” section of the Tribeca Aesthetics site, under a row of press logos'
						},
						{
							src: '/assets/gal-TribecaFocus.webp',
							alt: 'The “Areas of focus” carousel on the Tribeca Aesthetics site'
						},
						{
							src: '/assets/gal-TribecaMobile.webp',
							alt: 'Three phone-sized views of the Tribeca Aesthetics site'
						}
					],
					columns: 2
				}
			},
			{
				type: 'link',
				data: {
					primary: {
						text: 'Visit the site',
						href: 'https://www.tribecaaesthetics.com'
					}
				}
			}
		]
	},

	rac: {
		slug: 'rac',
		title: 'Rent-A-Christmas',
		subtitle: 'Brand, illustration, and e-commerce',
		heroImage: '/assets/gal-RACsite.webp',
		cardData: {
			src: './assets/gal-RACsite.webp',
			alt: 'A thumbnail of the Rent-A-Christmas website',
			tags: ['illustration', 'branding', 'webdev'],
			body: 'A years-long partnership developing brand identity, a playful illustration library, and marketing collateral for this full-service Christmas decoration rental company. Capped off with a modern headless e-commerce website build that weaves the whimsical brand throughout a professional and modern rental experience.'
		},
		blocks: [
			{
				type: 'stats',
				data: {
					domain: 'Consumer & Commercial Rentals',
					year: '2020-2025',
					role: 'Full-stack Developer & Brand Designer',
					skills: ['Illustration', 'Brand Design', 'Web Design', 'Full-stack Development']
				}
			},
			{
				type: 'textImage',
				data: {
					text: '<p>Rent-A-Christmas is a full-service Christmas decoration rental company for homes and businesses. Over several years I developed their brand identity, a playful illustration style and library, and print and digital collateral, then designed and built a headless e-commerce site on Shopify and Sanity.</p>'
				}
			},
			{
				type: 'gallery',
				data: {
					images: [
						{ src: '/assets/gal-RACsite.webp', alt: 'The Rent-A-Christmas website' },
						{
							src: '/assets/gal-RACbuses.png',
							alt: 'Illustrated buildings in snow globes: a cafe, a hotel, a hospital, and an office tower'
						},
						{
							src: '/assets/gal-RACvalues.png',
							alt: 'Illustrations of elves carrying gifts and a decorated tree'
						},
						{
							src: '/assets/gal-RACStyleGuide.png',
							alt: 'Pages from the Rent-A-Christmas brand style guide'
						}
					],
					columns: 2
				}
			},
			{
				type: 'link',
				data: {
					primary: {
						text: 'Visit the site',
						href: 'https://www.rent-a-christmas.com'
					}
				}
			}
		]
	},

	pex: {
		slug: 'pex',
		title: 'PEX',
		subtitle: 'Product, marketing, and brand design',
		heroImage: '/assets/gal-PEXOnboarding.png',
		cardData: {
			src: './assets/gal-PEXOnboarding.png',
			alt: 'A thumbnail showing the stepper component of PEX onboarding',
			tags: ['ux', 'email', 'video', 'branding'],
			body: 'Years of design across product, marketing, and brand for a business spend management platform.'
		},
		blocks: [
			{
				type: 'stats',
				data: {
					domain: 'B2B Fintech',
					year: '2018-2023',
					role: 'UX Designer & Developer',
					skills: ['UX Design', 'Email Design', 'Video Production', 'Design Systems']
				}
			},
			{
				type: 'textImage',
				data: {
					text: '<p>PEX provides prepaid business cards and spend management software. Over several years I worked across product, marketing, and brand: onboarding emails and documentation, feature education videos, an email and marketing design system, card design, and trade-show branding.</p>'
				}
			},
			{
				type: 'gallery',
				data: {
					images: [
						{ src: '/assets/gal-PEXOnboarding.png', alt: 'The PEX onboarding stepper component' },
						{
							src: '/assets/gal-PEXatWork.png',
							alt: 'A PEX@Work email with a feature video thumbnail'
						},
						{ src: '/assets/gal-PEXcard.png', alt: 'A grid of PEX card design comps' },
						{
							src: '/assets/gal-PEXcompsMocks.png',
							alt: 'PEX cards beside a phone showing the PEX app'
						},
						{ src: '/assets/gal-PEXvids.png', alt: 'PEX mobile app screens' },
						{
							src: '/assets/gal-PEXSpaces.jpg',
							alt: 'A PEX trade-show booth with a pop-up banner and branded tablecloth'
						}
					],
					columns: 3
				}
			}
		]
	},

	lsf: {
		slug: 'lsf',
		title: 'Life Sciences Foundation',
		subtitle: 'Editorial design',
		heroImage: '/assets/gal-LSFmag.png',
		cardData: {
			src: './assets/gal-LSFmag.png',
			alt: 'A thumbnail showing off LSF magazine pages',
			tags: ['print', 'editorial design', 'data viz'],
			body: 'Telling the story of biotechnology in a quarterly print magazine.'
		},
		blocks: [
			{
				type: 'stats',
				data: {
					domain: 'Science History',
					year: '2016-2018',
					role: 'Designer & Production Lead',
					skills: ['Editorial Design', 'Data Visualization', 'Illustration', 'Print Production']
				}
			},
			{
				type: 'textImage',
				data: {
					text: '<p>Life Sciences Foundation was a nonprofit devoted to telling the story of the life sciences and biotechnology. I designed their quarterly print magazine, including data visualizations and editorial illustration, and managed print production.</p>'
				}
			},
			{
				type: 'gallery',
				data: {
					images: [
						{ src: '/assets/gal-LSFmag.png', alt: 'An LSF Magazine cover and spread' },
						{
							src: '/assets/gal-LSFbook.png',
							alt: 'A Biotech Hall of Fame awards book and interior spreads'
						}
					],
					columns: 2
				}
			}
		]
	}
};

// Export arrays for use in gallery components
export const clients = Object.values(clientDetails)
	.filter((client) => client.cardData) // Only include clients with card data
	.map((client) => ({
		...client.cardData,
		slug: client.slug,
		title: client.title,
		hasOnsitePage: true
	}));
