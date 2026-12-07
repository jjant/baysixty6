import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { App } from "./App.tsx";
import { absoluteUrl, INDEXABLE } from "./config.ts";
import { robotsTxt, sitemapXml } from "./lib/sitemap.ts";
import { Router } from "./router.tsx";
import { href, PAGE_ROUTES, type Route } from "./routes.ts";

export { PAGE_ROUTES, pageKey, toPath } from "./routes.ts";

export interface RenderedPage {
	/** Tags for `<head>`: title, description, canonical URL, sharing metadata, preloads. */
	readonly head: string;
	readonly html: string;
}

// React writes the tags it wants in `<head>` ahead of the markup when it is not rendering
// the whole document itself. Attribute values and titles are escaped, so `<` and `>`
// cannot appear inside one of these tags.
const HEAD_TAG = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)/;

function splitHead(markup: string): RenderedPage {
	const tags: string[] = [];
	let html = markup;
	for (let tag = HEAD_TAG.exec(html); tag !== null; tag = HEAD_TAG.exec(html)) {
		tags.push(tag[0]);
		html = html.slice(tag[0].length);
	}
	return { head: tags.join("\n\t\t"), html };
}

/** The URL path a route is served at. Unknown URLs are answered with `404.html`. */
const pathOf = (route: Route): string =>
	route.name === "notFound" ? `${import.meta.env.BASE_URL}404.html` : href(route);

export async function render(route: Route): Promise<RenderedPage> {
	const { prelude } = await prerender(
		<StrictMode>
			<Router initialPath={pathOf(route)}>
				<App />
			</Router>
		</StrictMode>,
	);
	const page = splitHead(await new Response(prelude).text());
	if (!page.head.includes("<title>")) throw new Error("The page rendered without a <title>");
	return page;
}

export interface SiteFile {
	/** Path below the site root. */
	readonly path: string;
	readonly content: string;
}

/**
 * `robots.txt` and `sitemap.xml`, for builds that search engines may index. A preview
 * gets neither: it is kept out of search results by the `noindex` tag on every page,
 * which a crawler can only see if it is allowed to fetch the page.
 */
export function crawlerFiles(): SiteFile[] {
	if (!INDEXABLE) return [];
	const urls = PAGE_ROUTES.map((route) => absoluteUrl(href(route)));
	const sitemap = absoluteUrl(`${import.meta.env.BASE_URL}sitemap.xml`);
	return [
		{ path: "sitemap.xml", content: sitemapXml(urls) },
		{ path: "robots.txt", content: robotsTxt(sitemap) },
	];
}
