/**
 * Where and how the site is published. The defaults describe the preview on GitHub Pages;
 * a build for the park's own domain sets `VITE_SITE_ORIGIN`, `VITE_INDEXABLE` and `BASE_PATH`.
 */

/** Scheme and host the site is served from, without a trailing slash. */
export const SITE_ORIGIN: string = import.meta.env.VITE_SITE_ORIGIN ?? "https://jjant.github.io";

/**
 * Whether search engines may index this build. Off unless asked for, so a preview
 * never competes with the real site in search results.
 */
export const INDEXABLE: boolean = import.meta.env.VITE_INDEXABLE === "true";

/** Turn a root-relative path, such as the ones `href()` returns, into a full URL. */
export const absoluteUrl = (path: string): string => `${SITE_ORIGIN}${path}`;
