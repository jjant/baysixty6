import type { Photo } from "../data/photos.ts";

interface PictureProps {
	readonly photo: Photo;
	/** How wide the image is drawn, so the browser can pick the smallest file that fits. */
	readonly sizes: string;
	/** Set for the one image that is the largest thing on screen at load. */
	readonly priority?: boolean;
	readonly className?: string;
}

export function Picture({ photo, sizes, priority = false, className }: PictureProps) {
	const { sources, img } = photo.picture;
	return (
		<picture>
			{Object.entries(sources).map(([format, srcSet]) => (
				<source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
			))}
			<img
				className={className}
				src={img.src}
				width={img.w}
				height={img.h}
				alt={photo.alt}
				loading={priority ? "eager" : "lazy"}
				decoding={priority ? "sync" : "async"}
				fetchPriority={priority ? "high" : "auto"}
			/>
		</picture>
	);
}
