// Client portfolio details
// Each page showcases all work done for a specific client

export const clientDetails = {
	tribeca: {
		slug: 'tribeca',
		title: 'Tribeca Aesthetics',
		subtitle: 'Comprehensive branding and digital presence',
		heroImage: './assets/ph.svg',
		// Gallery card data
		cardData: {
			src: './assets/ph.svg',
			alt: 'Tribeca Aesthetics Logo',
			tags: ['branding', 'webdev', 'marketing'],
			body: 'A comprehensive branding and digital presence for a premier center for regenerative aesthetics.',
			button: {
				txt: 'Read more',
				href: '#'
			}
		},
		blocks: [
			{
				type: 'stats',
				data: {
					domain: 'Medical Aesthetics',
					year: '2024',
					role: 'Designer & Developer',
					skills: ['Brand Strategy', 'Web Design', 'Marketing']
				}
			},
			{
				type: 'comingSoon'
			}
		]
	},

	rac: {
		slug: 'rac',
		title: 'Rent-A-Christmas',
		subtitle: 'Brand illustration, identity, and a headless e-commerce site',
		heroImage: '/assets/gal-RACsite.png',
		// Gallery card data
		cardData: {
			src: './assets/gal-RACsite.png',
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
					heading: 'About the Client',
					text: '<p>Rent-A-Christmas is a full-service Christmas decoration rental company for homes and businesses. Over several years I developed their brand identity and illustration library, their print and digital collateral, and a Shopify Themes brochure site, before rebuilding the site as a headless e-commerce platform for the launch of their rental store.</p>'
				}
			},
			{
				type: 'textImage',
				data: {
					heading: 'An Askew Illustration Style',
					text: "<p>The first illustration task was a set showing the kinds of businesses that use Rent-A-Christmas. We landed on a style I called 'Askew': bright, playful, and inspired by 1950s cartoons. There are no 90-degree angles. Anywhere a line would be vertical or horizontal, I pushed it slightly off.</p><p>That set kicked off the style that became a fundamental part of the brand.</p>",
					image: {
						src: '/assets/gal-RACbuses.png',
						alt: 'Four illustrated buildings in snow globes: a cafe, a hotel, a hospital, and an office tower'
					},
					imagePosition: 'left'
				}
			},
			{
				type: 'textImage',
				data: {
					heading: 'Building a Brand Library',
					text: "<p>Later sets for the website illustrated the service's benefits and the company's values, and established the brand's recurring characters, like the elves. I collected the illustrations, colors, type, and colorful asymmetric shapes into a brand style guide.</p>",
					image: {
						src: '/assets/gal-RACvalues.png',
						alt: 'Illustrations of elves carrying gifts and a decorated tree on colorful rounded shapes'
					}
				}
			},
			{
				type: 'challenge',
				data: {
					challenge: {
						heading: 'The Website Problem',
						text: '<p>RAC was launching a rental e-commerce initiative and had outgrown the Shopify Themes site builder. They wanted control over the e-commerce interaction and room to expand their sales funnel content, on an aggressive timeline to launch well before Christmas.</p>'
					},
					solution: {
						heading: 'The Headless Approach',
						text: "<p>I kept the 500+ item product catalog and inventory in Shopify and moved all other content into the Sanity headless CMS. The front end is built on Shopify's Hydrogen (a Remix-based React framework) with TypeScript and Tailwind, querying with GraphQL and GROQ.</p>"
					}
				}
			},
			{
				type: 'textImage',
				data: {
					heading: 'Playful, but Professional',
					text: "<p>I designed the site in Figma, taking cues from Tailwind UI. The illustration library had to be balanced against a clean, modern layout that kept the professional, 'authority in the field' tone RAC's stakeholders wanted, so the illustrations and asymmetric shapes appear as accents.</p><p>The shapes are used throughout the site, both as clip-paths framing images and as SVG backgrounds, some pre-selected and some chosen at random on load.</p>",
					image: {
						src: '/assets/gal-RACsite.png',
						alt: 'The Rent-A-Christmas website'
					}
				}
			},
			{
				type: 'deliverables',
				data: {
					heading: 'Under the Hood',
					items: [
						'Sanity Studio schema with validation and editor documentation, launched first so the RAC team could start entering content',
						'Types generated from the Sanity schema, so each block has the same required and optional fields in the schema, the types, the query snippets, and the React components',
						'A CLI pipeline that runs original icons and illustrations through SVGO and SVGR, making them selectable in Sanity and rendering them as React components on the site',
						'Asymmetric brand shapes implemented as both clip-paths and SVG backgrounds'
					]
				}
			},
			{
				type: 'gallery',
				data: {
					images: [
						{
							src: '/assets/gal-RACStyleGuide.png',
							alt: 'Pages from the Rent-A-Christmas brand style guide'
						},
						{
							src: '/assets/RAC_STYLE.png',
							alt: 'An illustrated Christmas tree with gifts and a string of lights'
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
		subtitle: 'Digital product design and development',
		heroImage: '/assets/gal-PEXOnboarding.png',
		// Gallery card data
		cardData: {
			src: './assets/gal-PEXOnboarding.png',
			alt: 'A thumbnail showing the stepper component of PEX onboarding',
			tags: ['emails', 'documentation', 'branding'],
			body: 'Improving the user experience of onboarding and platform usage at PEX.',
			button: {
				txt: 'welcome aboard',
				href: 'https://www.behance.net/gallery/130217977/PEX-Onboarding'
			}
		},
		blocks: [
			{
				type: 'stats',
				data: {
					domain: 'B2B Fintech',
					year: '2020-2021',
					role: 'UX Designer & Developer',
					skills: ['UX Design', 'Front-end Development', 'User Research', 'Design Systems']
				}
			},
			{
				type: 'textImage',
				data: {
					heading: 'About the Client',
					text: '<p>PEX provides corporate card and spend management software for businesses. I worked on multiple initiatives to improve their digital product experience, from onboarding flows to design system development.</p>'
				}
			},
			{
				type: 'deliverables',
				data: {
					heading: 'What I Built',
					items: [
						'Redesigned customer onboarding flow with progressive disclosure',
						'Visual stepper component for multi-step processes',
						'User research and usability testing',
						'Design system components and documentation',
						'Prototypes for user testing and stakeholder buy-in',
						'Production-ready React components',
						'Accessibility improvements across the platform'
					]
				}
			},
			{
				type: 'gallery',
				data: {
					images: [
						{ src: '/assets/gal-PEXOnboarding.png', alt: 'PEX onboarding flow' },
						{ src: '/assets/gal-PEXSpaces.jpg', alt: 'PEX brand work' }
					],
					columns: 2
				}
			},
			{
				type: 'link',
				data: {
					primary: {
						text: 'View on Behance',
						href: 'https://www.behance.net/gallery/130217977/PEX-Onboarding'
					}
				}
			}
		]
	},

	lsf: {
		slug: 'lsf',
		title: 'Life Science Foundation',
		subtitle: 'Editorial design and data visualization',
		heroImage: '/assets/gal-LSFmag.png',
		// Gallery card data
		cardData: {
			src: './assets/gal-LSFmag.png',
			alt: 'A thumbnail showing off LSF magazine pages',
			tags: ['print', 'editorial design', 'data viz'],
			body: 'Telling the story of biotechnology in a quarterly print magazine.',
			button: {
				txt: "let's see",
				href: 'https://www.behance.net/gallery/40207321/LSF-Magazine'
			}
		},
		blocks: [
			{
				type: 'stats',
				data: {
					domain: 'Science Communication',
					year: '2016-2018',
					role: 'Designer & Production Lead',
					skills: ['Editorial Design', 'Data Visualization', 'Illustration', 'Print Production']
				}
			},
			{
				type: 'textImage',
				data: {
					heading: 'About the Client',
					text: '<p>Life Science Foundation is a biotechnology research and policy organization. I designed their quarterly print magazine, translating complex scientific research into accessible visual narratives for diverse audiences including scientists, policymakers, and the public.</p>'
				}
			},
			{
				type: 'deliverables',
				data: {
					heading: 'What I Built',
					items: [
						'8 quarterly magazine issues (60+ pages each)',
						'Custom data visualizations and infographics',
						'Modular layout system for diverse content types',
						'Editorial illustration and iconography',
						'Typography and grid systems for scientific content',
						'Photo direction and image selection',
						'Print production and prepress management'
					]
				}
			},
			{
				type: 'gallery',
				data: {
					images: [{ src: '/assets/gal-LSFmag.png', alt: 'LSF Magazine spread' }],
					columns: 1
				}
			},
			{
				type: 'link',
				data: {
					primary: {
						text: 'View on Behance',
						href: 'https://www.behance.net/gallery/40207321/LSF-Magazine'
					}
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
