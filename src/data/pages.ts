/**
 * The information pages, at the paths baysixty6.com already serves them from.
 * Titles are the ones in the park's own menu; descriptions are what search results show.
 */
interface SitePage {
	/** Path below the site root, ending in a slash. */
	readonly path: string;
	readonly title: string;
	readonly description: string;
	/** The page one level up in the breadcrumb, when it is not the home page. */
	readonly parent?: string;
}

export const pages = {
	"find-us": {
		path: "find-us/",
		title: "Find Us",
		description:
			"BAYSIXTY6 Skate Park is at Bay 66, Acklam Road, London W10 5YU, under the Westway. Nearest tube: Ladbroke Grove or Westbourne Park.",
	},
	"opening-times": {
		path: "find-us/opening-times/",
		title: "Opening Times",
		parent: "find-us",
		description:
			"BAYSIXTY6 is open noon to 9pm, Monday to Sunday. Late sessions to 10pm on Tuesday, Wednesday and Thursday, and Beginners Only sessions from 10am at weekends.",
	},
	prices: {
		path: "find-us/prices/",
		title: "Prices",
		parent: "find-us",
		description:
			"Session, pass, club, lesson and equipment hire prices at BAYSIXTY6 Skate Park, and why we keep them as low as we can.",
	},
	"equipment-hire": {
		path: "find-us/equipment-hire/",
		title: "Equipment Hire",
		parent: "find-us",
		description:
			"No equipment of your own? Hire a skateboard, scooter, helmet or pads at BAYSIXTY6 Skate Park.",
	},
	"venue-hire": {
		path: "find-us/venue-hire/",
		title: "Venue Hire",
		parent: "find-us",
		description:
			"Hire BAYSIXTY6 Skate Park for parties, presentations, demonstrations, castings, corporate days out and shoots.",
	},
	"on-site": {
		path: "find-us/on-site/",
		title: "On Site",
		parent: "find-us",
		description:
			"Facilities at BAYSIXTY6 Skate Park: disabled access, lockers, bike racks, an indoor viewing area with free WiFi, a first aid room and the Skate Shop.",
	},
	rules: {
		path: "find-us/rules/",
		title: "Rules",
		parent: "find-us",
		description:
			"The rules at BAYSIXTY6 Skate Park: helmets, beginners, BMX, scooter and skateboard policies, protection and staying hydrated.",
	},
	"skate-academy": {
		path: "skate-academy/",
		title: "Skate Academy",
		description:
			"Learn to skateboard at BAYSIXTY6 Skate Academy: Beginners Only sessions, group lessons, one to one instruction and Skate Camp in the school holidays.",
	},
	community: {
		path: "charity/",
		title: "Community",
		description:
			"BAYSIXTY6 operates as a not-for-profit. Our goals, our charitable objects and what the park does for the communities around it.",
	},
	about: {
		path: "about/",
		title: "About",
		description:
			"Since 1996 BAYSIXTY6 Skate Park has turned derelict land underneath the Westway in North Kensington into a community asset.",
	},
} as const satisfies Record<string, SitePage>;

export type PageId = keyof typeof pages;

export const PAGE_IDS = Object.keys(pages) as readonly PageId[];

/** The page above this one, or `null` when it sits directly under the home page. */
export function parentOf(id: PageId): PageId | null {
	const page: SitePage = pages[id];
	return page.parent !== undefined && Object.hasOwn(pages, page.parent)
		? (page.parent as PageId)
		: null;
}
