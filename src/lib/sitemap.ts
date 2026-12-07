/** The two files that tell search engines what to crawl. Only written for indexable builds. */

const escapeXml = (value: string): string =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");

/** `urls` are full URLs. No `lastmod`: the build cannot know when the content last changed. */
export function sitemapXml(urls: readonly string[]): string {
	const entries = urls.map((url) => `\t<url><loc>${escapeXml(url)}</loc></url>`);
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...entries,
		"</urlset>",
		"",
	].join("\n");
}

export function robotsTxt(sitemapUrl: string): string {
	return ["User-agent: *", "Allow: /", "", `Sitemap: ${sitemapUrl}`, ""].join("\n");
}
