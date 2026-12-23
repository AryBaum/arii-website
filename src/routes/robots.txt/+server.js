import { SITE_URL } from '$lib/seo.js';

export const prerender = true;

// /games and /demos hold the raw files that the real pages show, so they stay out of search
export function GET() {
	const body = `User-agent: *
Disallow: /games/
Disallow: /demos/

Sitemap: ${SITE_URL}/sitemap.xml
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
