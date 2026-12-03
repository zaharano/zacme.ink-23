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
		subtitle: 'Product, marketing, and brand design for a spend management platform',
		heroImage: '/assets/gal-PEXOnboarding.png',
		// Gallery card data
		cardData: {
			src: './assets/gal-PEXOnboarding.png',
			alt: 'A thumbnail showing the stepper component of PEX onboarding',
			tags: ['ux', 'email', 'video', 'branding'],
			body: 'Years of design across product, marketing, and brand at PEX: onboarding, feature education videos, an email design system, and branding out in the physical world.'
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
					heading: 'About the Client',
					text: "<p>PEX provides prepaid business Visa cards and spend management software that let companies fund staff spending, set spend rules, capture receipts, and reconcile expenses. I worked with PEX's product, marketing, sales, and customer success teams on a long run of projects, from onboarding and user education to card design and trade-show booths.</p>"
				}
			},
			{
				type: 'challenge',
				data: {
					challenge: {
						heading: 'Onboarding: The Problem',
						text: '<p>Sales and customer success flagged high attrition among new users. Security and identity verification make financial onboarding long, and users told us they felt lost: unsure whether things were moving, when they could use their account, and frustrated by each new step when they thought they were nearly done.</p>'
					},
					solution: {
						heading: 'Onboarding: The Approach',
						text: '<p>We couldn\'t remove steps or shorten processing, so we got much better at signalling. I redesigned the onboarding email series around a clear stepper component, placed at the top and bottom of every email, with error states and a button to fix each problem, and stated how long every step would take.</p><p>We also used the waiting time: short "Did you know you can start doing this now?" emails pointed new users to features like custom spend rules and card groups, and a streamlined Getting Started guide stepped through the basics.</p>'
					}
				}
			},
			{
				type: 'textImage',
				data: {
					heading: 'PEX@Work',
					text: "<p>Accounts with flagging engagement often weren't using PEX's more advanced features. Marketing, sales, and product teamed up on a campaign to train existing users, and many features were best taught by showing them.</p><p>I produced a series of narrated screen-capture videos with light motion graphics: twelve at first, then re-produced and expanded to eighteen when the platform was overhauled in 2019. They went into knowledge-base articles and a targeted email and landing page campaign, and sales used them in demos. After testing richer emails, the clear winner was linking straight to the video.</p>",
					image: {
						src: '/assets/gal-PEXatWork.png',
						alt: 'A PEX@Work email with a video thumbnail for Receipt Capture'
					},
					imagePosition: 'left'
				}
			},
			{
				type: 'outcomes',
				data: {
					summary:
						'Onboarding retention rose modestly even though time to first spend stayed the same, and new users started using features like custom spend rules earlier. The PEX@Work emails beat comparable emails on opens and click-through, and usage of the targeted features increased.',
					metrics: [
						{ value: '4×', label: 'Traffic to knowledge-base articles with videos added' },
						{ value: '18', label: 'Feature demo videos produced' }
					]
				}
			},
			{
				type: 'textImage',
				data: {
					heading: 'A Design System for Email and Marketing',
					text: '<p>This work happened during and after a complete overhaul of the PEX web app, which moved to the Clarity UI framework. I brought that visual language into the email series and guides for consistency, especially for new users. The Figma components and styles I built for them became the basis of an expanded design system for PEX emails and marketing pages.</p>'
				}
			},
			{
				type: 'textImage',
				data: {
					heading: 'PEX in the Physical World',
					text: "<p>I designed branding for PEX's entryway and front of office (mostly for an audience of PEX employees), mocking up a range of concepts that the team voted on. I also designed trade-show pieces, from pop-up banners and tablecloths to larger booths and swag.</p>",
					image: {
						src: '/assets/gal-PEXSpaces.jpg',
						alt: 'A PEX trade-show booth with a pop-up banner and branded tablecloth'
					}
				}
			},
			{
				type: 'deliverables',
				data: {
					heading: 'Across the Years',
					items: [
						'Onboarding email series with a stepper component and error states',
						'Getting Started guide and knowledge-base documentation layout',
						'PEX@Work feature videos, emails, and landing pages',
						'Figma design system for emails and marketing pages',
						'User research and usability testing',
						'Prototypes for user testing and stakeholder buy-in',
						'Production-ready React components',
						'Accessibility improvements across the platform',
						'Card design comps and product mockups',
						'Office branding and trade-show materials'
					]
				}
			},
			{
				type: 'gallery',
				data: {
					images: [
						{ src: '/assets/gal-PEXcard.png', alt: 'A grid of PEX card design comps' },
						{
							src: '/assets/gal-PEXcompsMocks.png',
							alt: 'PEX cards beside a phone showing the PEX app'
						},
						{ src: '/assets/gal-PEXvids.png', alt: 'PEX mobile app screens with the PEX logo' }
					],
					columns: 3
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
