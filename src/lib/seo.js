import { projects, getChannelRoute } from '$lib/data/projects.js';

// The site's main address, with no slash at the end. Search engines, link previews
// and the sitemap all use this, so change it here when the site moves to its own domain.
export const SITE_URL = 'https://www.arielletetelbaum.com';

export const AUTHOR = 'Arielle Tetelbaum';
export const SITE_DESCRIPTION =
	"Arielle Tetelbaum is a UI/UX designer studying Computer Science at Western University. Browse her case studies and games like channels on the Wii Menu.";

/** Every channel that has a page to visit */
export const channelLinks = projects
	.map((p) => ({ name: p.name, description: p.description, href: getChannelRoute(p) }))
	.filter((p) => p.href);

// Tells Google who the site is about, and that these profiles are the same person
export const PERSON = {
	'@type': 'Person',
	'@id': `${SITE_URL}/#arielle`,
	name: AUTHOR,
	alternateName: 'Arii',
	url: `${SITE_URL}/`,
	jobTitle: 'UI/UX Designer',
	affiliation: { '@type': 'CollegeOrUniversity', name: 'Western University' },
	sameAs: ['https://www.linkedin.com/in/arielle-tetelbaum', 'https://github.com/AryBaum']
};
