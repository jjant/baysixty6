/// <reference types="vite/client" />

interface ImportMetaEnv {
	/** Where the site is published, e.g. `https://www.baysixty6.com`. No trailing slash. */
	readonly VITE_SITE_ORIGIN?: string;
	/** Set to `true` to let search engines index the build. */
	readonly VITE_INDEXABLE?: string;
}

// `photo.jpg?w=640;1280&format=avif;webp;jpg&as=picture` resolves to responsive sources.
declare module "*&as=picture" {
	import type { Picture } from "vite-imagetools";

	const picture: Picture;
	export default picture;
}

// `photo.jpg?w=1200&h=630&format=jpg&as=url` resolves to the URL of one processed file.
declare module "*&as=url" {
	const url: string;
	export default url;
}
