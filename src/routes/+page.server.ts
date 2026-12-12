import { env } from '$env/dynamic/private';
import { getSiteUrl } from '$lib/server/site-url';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	siteUrl: getSiteUrl(),
	isPreview: env.VERCEL_ENV === 'preview',
	googleVerification: env.GOOGLE_SITE_VERIFICATION?.trim()
});
