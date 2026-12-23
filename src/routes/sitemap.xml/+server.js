import { SITE_URL, channelLinks } from '$lib/seo.js';

export const prerender = true;

// The list of pages for search engines. New channels are added automatically.
export function GET() {
	const urls = ['/', ...channelLinks.map((c) => c.href)];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `\t<url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
