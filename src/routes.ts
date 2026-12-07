import { BOOKING_SLUGS, type BookingSlug, bookable } from "./data/bookings.ts";
import { PAGE_IDS, type PageId, pages } from "./data/pages.ts";

export type Route =
	| { readonly name: "home" }
	| { readonly name: "bookings" }
	| { readonly name: "booking"; readonly slug: BookingSlug }
	| { readonly name: "page"; readonly id: PageId }
	| { readonly name: "notFound" };

/** Every route that has a page of its own on disk. */
export type PageRoute = Exclude<Route, { name: "notFound" }>;

/**
 * Path below the site root, always ending in a slash so it maps to a directory index.
 * Paths are the ones baysixty6.com already uses, so links and search rankings carry over.
 */
export function toPath(route: PageRoute): string {
	switch (route.name) {
		case "home":
			return "";
		case "bookings":
			return "product-category/bookings/";
		case "booking":
			return `product/${route.slug}/`;
		case "page":
			return pages[route.id].path;
	}
}

export const PAGE_ROUTES: readonly PageRoute[] = [
	{ name: "home" },
	{ name: "bookings" },
	...BOOKING_SLUGS.map((slug) => ({ name: "booking", slug }) as const),
	...PAGE_IDS.map((id) => ({ name: "page", id }) as const),
];

const pagesByPath: ReadonlyMap<string, PageRoute> = new Map(
	PAGE_ROUTES.map((route) => [toPath(route), route]),
);

/** Identifies which page a prerendered HTML file holds, so the client hydrates the right one. */
export const pageKey = (route: Route): string =>
	route.name === "notFound" ? "404" : toPath(route);

/** Full URL path for links, including the base the site is deployed under. */
export const href = (route: PageRoute): string => `${import.meta.env.BASE_URL}${toPath(route)}`;

/** `pathname` is relative to the site root, with or without surrounding slashes. */
export function matchRoute(pathname: string): Route {
	const segments = pathname
		.split("/")
		.filter((segment) => segment !== "" && segment !== "index.html");
	const path = segments.length === 0 ? "" : `${segments.join("/")}/`;
	return pagesByPath.get(path) ?? { name: "notFound" };
}

/** Turn `location.pathname` into a route, dropping the deployment base. */
export function matchLocation(pathname: string): Route {
	const base = import.meta.env.BASE_URL;
	if (pathname.startsWith(base)) return matchRoute(pathname.slice(base.length));
	// `/baysixty6` without the trailing slash is still the home page.
	return `${pathname}/` === base ? { name: "home" } : { name: "notFound" };
}

export interface PageMeta {
	readonly title: string;
	readonly description: string;
}

export const SITE_NAME = "BAYSIXTY6 Skate Park";

export function pageMeta(route: Route): PageMeta {
	switch (route.name) {
		case "home":
			return {
				title: `${SITE_NAME} – London`,
				description:
					"BAYSIXTY6 Skate Park, Academy and Skate Shop under the Westway in North Kensington, London. Open seven days a week.",
			};
		case "bookings":
			return {
				title: `Bookings – ${SITE_NAME}`,
				description: "Book skate park sessions, passes and Skate Academy lessons at BAYSIXTY6.",
			};
		case "booking": {
			const { title, summary } = bookable(route.slug);
			return { title: `${title} – ${SITE_NAME}`, description: summary };
		}
		case "page": {
			const { title, description } = pages[route.id];
			return { title: `${title} – ${SITE_NAME}`, description };
		}
		case "notFound":
			return { title: `Page not found – ${SITE_NAME}`, description: "This page does not exist." };
	}
}
