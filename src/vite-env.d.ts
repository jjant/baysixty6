/// <reference types="vite/client" />

// `photo.jpg?w=640;1280&format=avif;webp;jpg&as=picture` resolves to responsive sources.
declare module "*&as=picture" {
	import type { Picture } from "vite-imagetools";

	const picture: Picture;
	export default picture;
}
