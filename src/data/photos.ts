import type { Picture } from "vite-imagetools";
import daylight from "../assets/photos/park-daylight-2024.jpg?w=640;960;1280;1920&format=avif;webp;jpg&quality=50&as=picture";
import daylightShare from "../assets/photos/park-daylight-2024.jpg?w=1200&h=630&fit=cover&format=jpg&quality=72&as=url";
import ledges from "../assets/photos/park-ledges-2016.jpg?w=480;768;1024&format=avif;webp;jpg&quality=55&as=picture";
import ledgesShare from "../assets/photos/park-ledges-2016.jpg?w=1200&h=630&fit=cover&format=jpg&quality=72&as=url";
import night from "../assets/photos/park-night-2015.jpg?w=480;768;1024&format=avif;webp;jpg&quality=55&as=picture";
import nightShare from "../assets/photos/park-night-2015.jpg?w=1200&h=630&fit=cover&format=jpg&quality=72&as=url";
import wide from "../assets/photos/park-wide-2016.jpg?w=480;768;1024&format=avif;webp;jpg&quality=55&as=picture";
import wideShare from "../assets/photos/park-wide-2016.jpg?w=1200&h=630&fit=cover&format=jpg&quality=72&as=url";

const CC_BY_2 = {
	name: "CC BY 2.0",
	url: "https://creativecommons.org/licenses/by/2.0/",
} as const;

export interface Credit {
	readonly title: string;
	readonly author: string;
	readonly source: "Wikimedia Commons" | "Flickr";
	readonly url: string;
	readonly licence: { readonly name: string; readonly url: string };
}

/** Size of the `share` crop: the 1.91:1 card that social networks and chat apps draw. */
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export interface Photo {
	readonly picture: Picture;
	/** URL of a 1200x630 JPEG for link previews. */
	readonly share: string;
	readonly alt: string;
	readonly credit: Credit;
}

/**
 * Real photos of the park under Creative Commons licences, resized and re-encoded.
 * Swap in the park's own photography by replacing the files in `src/assets/photos`.
 */
export const photos = {
	daylight: {
		picture: daylight,
		share: daylightShare,
		alt: "The street course at BAYSIXTY6 under the Westway flyover on a sunny day, with ledges, rails and a stair set",
		credit: {
			title: "BAYSIXTY6 Skate Park 2024-06-05",
			author: "Matt Brown",
			source: "Wikimedia Commons",
			url: "https://commons.wikimedia.org/wiki/File:BAYSIXTY6_Skate_Park_2024-06-05.jpg",
			licence: CC_BY_2,
		},
	},
	wide: {
		picture: wide,
		share: wideShare,
		alt: "Looking down the length of the park beneath the concrete flyover, banks and ledges in the foreground",
		credit: {
			title: "2016-04-25_BaySixtySix1",
			author: "Ungry Young Man",
			source: "Flickr",
			url: "https://www.flickr.com/photos/14385354@N00/26608545971",
			licence: CC_BY_2,
		},
	},
	ledges: {
		picture: ledges,
		share: ledgesShare,
		alt: "Two skaters crossing the plaza section of the park, beside manual pads and a curved rail",
		credit: {
			title: "2016-04-25_BaySixtySix3",
			author: "Ungry Young Man",
			source: "Flickr",
			url: "https://www.flickr.com/photos/14385354@N00/26608543941",
			licence: CC_BY_2,
		},
	},
	night: {
		picture: night,
		share: nightShare,
		alt: "The park lit up at night during an evening session, skaters standing at the edge of the course",
		credit: {
			title: "bay66",
			author: "Caetano Candal Sato",
			source: "Flickr",
			url: "https://www.flickr.com/photos/40794609@N03/21721476331",
			licence: CC_BY_2,
		},
	},
} as const satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;
