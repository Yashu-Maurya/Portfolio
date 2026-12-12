import { env } from '$env/dynamic/private';

export function getSiteUrl(): string | undefined {
	const url = env.SITE_URL?.trim();
	const vercelDomain = env.VERCEL_PROJECT_PRODUCTION_URL;
	const configuredUrl = url || (vercelDomain ? `https://${vercelDomain}` : undefined);

	if (!configuredUrl) return;

	try {
		const parsed = new URL(configuredUrl);
		if (
			(parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
			!parsed.username &&
			!parsed.password
		) {
			return parsed.origin;
		}
	} catch {
		return;
	}
}
