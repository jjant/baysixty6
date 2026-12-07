import { OFFICIAL_SITE, official } from "./data/site.ts";
import { href, matchRoute } from "./routes.ts";

/**
 * Link to a page by its baysixty6.com path. Pages rebuilt here are served from the same
 * paths, so the link stays in this site when it can and goes to the live site when it cannot.
 */
export function link(path: string): string {
	const route = matchRoute(path);
	return route.name === "notFound" ? official(path) : href(route);
}

/** The same, for a full baysixty6.com URL. Other URLs are returned untouched. */
export function localise(url: string): string {
	if (!url.startsWith(`${OFFICIAL_SITE}/`)) return url;
	const path = url.slice(OFFICIAL_SITE.length);
	// Search results, anchors and the like have no counterpart here.
	return /[?#]/.test(path) ? url : link(path);
}
