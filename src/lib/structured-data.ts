/**
 * schema.org descriptions of the park and what it sells, for search engines.
 * Plain functions over the same data the pages draw, so the two cannot drift apart.
 */
import { type BookingSlug, bookable, bookables, CATEGORY_LABEL } from "../data/bookings.ts";
import { ADDRESS, INSTAGRAM, PHONE } from "../data/site.ts";
import { formatPrice, type Pence } from "./money.ts";
import { WEEKLY_HOURS } from "./schedule.ts";
import { type Minutes, WEEKDAYS, type Weekday } from "./time.ts";

export type Schema = Readonly<Record<string, unknown>>;

const CONTEXT = "https://schema.org";

const DAY_NAME = {
	mon: "Monday",
	tue: "Tuesday",
	wed: "Wednesday",
	thu: "Thursday",
	fri: "Friday",
	sat: "Saturday",
	sun: "Sunday",
} as const satisfies Record<Weekday, string>;

/** `13:30`, as schema.org wants times. */
const clock = (minutes: Minutes): string =>
	`${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** `8.00`: a decimal number without a currency sign. */
const amount = (pence: Pence): string => (pence / 100).toFixed(2);

/** One entry per distinct pair of opening and closing times, listing the days that share it. */
function openingHours(): Schema[] {
	const groups = new Map<string, { opens: string; closes: string; days: string[] }>();
	for (const day of WEEKDAYS) {
		const { open, close } = WEEKLY_HOURS[day];
		const key = `${open}-${close}`;
		const group = groups.get(key) ?? { opens: clock(open), closes: clock(close), days: [] };
		group.days.push(DAY_NAME[day]);
		groups.set(key, group);
	}
	return [...groups.values()].map(({ opens, closes, days }) => ({
		"@type": "OpeningHoursSpecification",
		dayOfWeek: days,
		opens,
		closes,
	}));
}

function priceRange(): string {
	const prices = Object.values(bookables)
		.filter((item) => item.category === "skate-park")
		.map((item) => item.price);
	return `${formatPrice(Math.min(...prices))} to ${formatPrice(Math.max(...prices))}`;
}

interface PageRef {
	/** Full URL of the page the description sits on. */
	readonly url: string;
	/** Full URL of a photo. */
	readonly image: string;
}

export function parkSchema({ url, image }: PageRef, description: string): Schema {
	return {
		"@context": CONTEXT,
		"@type": "SportsActivityLocation",
		"@id": `${url}#park`,
		name: ADDRESS.name,
		description,
		url,
		image,
		telephone: PHONE.international,
		address: {
			"@type": "PostalAddress",
			streetAddress: ADDRESS.street,
			addressLocality: ADDRESS.city,
			postalCode: ADDRESS.postcode,
			addressCountry: ADDRESS.country,
		},
		geo: {
			"@type": "GeoCoordinates",
			latitude: ADDRESS.latitude,
			longitude: ADDRESS.longitude,
		},
		openingHoursSpecification: openingHours(),
		priceRange: priceRange(),
		sameAs: [INSTAGRAM],
	};
}

export function siteSchema(url: string, name: string): Schema {
	return { "@context": CONTEXT, "@type": "WebSite", name, url };
}

export function bookingSchema(slug: BookingSlug, { url, image }: PageRef): Schema {
	const item = bookable(slug);
	const price = { priceCurrency: "GBP", url };
	return {
		"@context": CONTEXT,
		"@type": "Product",
		name: item.title,
		description: item.summary,
		image,
		category: `${CATEGORY_LABEL[item.category]} > ${item.group}`,
		brand: { "@type": "Brand", name: "BAYSIXTY6" },
		offers: item.priceIsFrom
			? { "@type": "AggregateOffer", lowPrice: amount(item.price), ...price }
			: {
					"@type": "Offer",
					price: amount(item.price),
					availability: "https://schema.org/InStock",
					...price,
				},
	};
}

export interface Crumb {
	readonly name: string;
	/** Full URL. The last crumb is the page itself and may leave it out. */
	readonly url?: string;
}

export function breadcrumbSchema(crumbs: readonly Crumb[]): Schema {
	return {
		"@context": CONTEXT,
		"@type": "BreadcrumbList",
		itemListElement: crumbs.map(({ name, url }, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name,
			...(url === undefined ? {} : { item: url }),
		})),
	};
}

/** `<` is escaped so that no value can end the script element it is embedded in. */
export const serializeSchema = (schema: Schema): string =>
	JSON.stringify(schema).replaceAll("<", "\\u003c");
