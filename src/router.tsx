/**
 * Client-side navigation over the History API.
 *
 * Every page exists as prerendered HTML and every link is an ordinary `<a href>`, so the
 * site works before (or without) JavaScript. Once the app is running, this takes over
 * clicks on in-site links and swaps the page in place instead of loading a new document.
 */
import { createContext, type ReactNode, use, useEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { href, matchLocation, type Route } from "./routes.ts";

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
	listeners.add(listener);
	// Back and forward.
	window.addEventListener("popstate", listener);
	return () => {
		listeners.delete(listener);
		window.removeEventListener("popstate", listener);
	};
}

const currentPath = (): string => window.location.pathname;

function elementForHash(hash: string): HTMLElement | null {
	if (hash.length < 2) return null;
	try {
		return document.getElementById(decodeURIComponent(hash.slice(1)));
	} catch {
		// A malformed escape sequence: there is no such element.
		return null;
	}
}

/** After the new page is drawn, put the viewport and the focus where a page load would. */
function settle(hash: string): void {
	const anchor = elementForHash(hash);
	if (anchor) anchor.scrollIntoView({ behavior: "instant" });
	else window.scrollTo({ top: 0, left: 0, behavior: "instant" });

	// Keyboards and screen readers carry on from the new page's heading, not from a link
	// that may no longer exist.
	const target =
		anchor ??
		document.querySelector<HTMLElement>("main h1") ??
		document.querySelector<HTMLElement>("main");
	if (!target) return;
	if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
	target.focus({ preventScroll: true });
}

const prefersReducedMotion = (): boolean =>
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Go to an in-site URL without loading a new document. */
export function navigate(to: string | URL): void {
	const url = new URL(to, window.location.href);
	const changesPage = url.pathname !== window.location.pathname;

	const commit = (): void => {
		if (url.href !== window.location.href) window.history.pushState(null, "", url);
		// Draw the new page before scrolling and focusing inside it.
		flushSync(() => {
			for (const listener of listeners) listener();
		});
		settle(url.hash);
	};

	if (
		changesPage &&
		!prefersReducedMotion() &&
		typeof document.startViewTransition === "function"
	) {
		document.startViewTransition(commit);
	} else {
		commit();
	}
}

/** The link a click should be taken over for, or `null` to leave it to the browser. */
function inSiteLink(event: MouseEvent): HTMLAnchorElement | null {
	if (event.defaultPrevented || event.button !== 0) return null;
	// Modified clicks open a new tab or window, or download.
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;

	const link = event.target instanceof Element ? event.target.closest("a") : null;
	if (!(link instanceof HTMLAnchorElement)) return null;
	if ((link.target !== "" && link.target !== "_self") || link.hasAttribute("download")) return null;
	if (link.origin !== window.location.origin) return null;
	if (!link.pathname.startsWith(import.meta.env.BASE_URL)) return null;

	// A jump within the page already on screen: the browser does that well on its own.
	const { pathname, search } = window.location;
	if (link.hash !== "" && link.pathname === pathname && link.search === search) return null;
	return link;
}

function onClick(event: MouseEvent): void {
	const link = inSiteLink(event);
	if (!link) return;
	event.preventDefault();
	navigate(link.href);
}

const RouteContext = createContext<Route>({ name: "notFound" });

interface RouterProps {
	/** The path being rendered: the build knows it per page, the browser reads its address bar. */
	readonly initialPath: string;
	readonly children: ReactNode;
}

export function Router({ initialPath, children }: RouterProps) {
	const path = useSyncExternalStore(subscribe, currentPath, () => initialPath);

	useEffect(() => {
		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	}, []);

	return <RouteContext value={matchLocation(path)}>{children}</RouteContext>;
}

export const useRoute = (): Route => use(RouteContext);

/** The root-relative URL of the page on screen, or `null` on the not found page. */
export function useCurrentHref(): string | null {
	const route = useRoute();
	return route.name === "notFound" ? null : href(route);
}
