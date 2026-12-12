import { text } from '@sveltejs/kit';
import { getSiteUrl } from '$lib/server/site-url';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => {
	const siteUrl = getSiteUrl();
	const sitemap = siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : '';
	return text(`User-agent: *\nDisallow:\n${sitemap}`);
};
