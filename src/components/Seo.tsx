import fontUrl from "@fontsource-variable/open-sans/files/open-sans-latin-standard-normal.woff2?url";
import { absoluteUrl, INDEXABLE } from "../config.ts";
import { bookable } from "../data/bookings.ts";
import { photos, SHARE_IMAGE_SIZE } from "../data/photos.ts";
import { href, pageMeta, type Route, SITE_NAME } from "../routes.ts";

/**
 * Everything a page puts in `<head>`. React moves these elements there from wherever
 * they are rendered, and keeps them in step with the route as the visitor moves around.
 */
export function Seo({ route }: { route: Route }) {
	const { title, description } = pageMeta(route);
	const url = route.name === "notFound" ? null : absoluteUrl(href(route));
	const photo = route.name === "booking" ? photos[bookable(route.slug).photo] : photos.daylight;

	return (
		<>
			<title>{title}</title>
			<meta name="description" content={description} />
			{/* A preview must not compete with the real site, and an error page is never a result. */}
			{(!INDEXABLE || url === null) && <meta name="robots" content="noindex, nofollow" />}
			{url && <link rel="canonical" href={url} />}

			<meta property="og:site_name" content={SITE_NAME} />
			<meta property="og:locale" content="en_GB" />
			<meta property="og:type" content="website" />
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			{url && <meta property="og:url" content={url} />}
			<meta property="og:image" content={absoluteUrl(photo.share)} />
			<meta property="og:image:width" content={String(SHARE_IMAGE_SIZE.width)} />
			<meta property="og:image:height" content={String(SHARE_IMAGE_SIZE.height)} />
			<meta property="og:image:alt" content={photo.alt} />
			<meta name="twitter:card" content="summary_large_image" />

			{/* The one font file every page needs before it can draw text. */}
			<link rel="preload" as="font" type="font/woff2" href={fontUrl} crossOrigin="" />
		</>
	);
}
