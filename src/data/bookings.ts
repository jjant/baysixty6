import { type Pence, pounds } from "../lib/money.ts";
import { at, type Minutes, type Weekday } from "../lib/time.ts";
import type { PhotoId } from "./photos.ts";
import { OFFICIAL_SITE } from "./site.ts";

export type Category = "skate-park" | "skate-academy";

export const CATEGORY_LABEL = {
	"skate-park": "Skate Park",
	"skate-academy": "Skate Academy",
} as const satisfies Record<Category, string>;

/** A block that repeats every week on the given days. */
export interface WeeklySlot {
	readonly days: readonly Weekday[];
	readonly start: Minutes;
	readonly end: Minutes;
}

export interface Bookable {
	readonly title: string;
	readonly category: Category;
	/** Sub-category as it appears in the park's own breadcrumbs. */
	readonly group: string;
	readonly price: Pence;
	/** "From £50": the price grows with options chosen at booking. */
	readonly priceIsFrom: boolean;
	/** What it costs to turn up unbooked, where the park publishes it. */
	readonly doorPrice?: Pence;
	/** Extra people who can join the same booking at a different rate. */
	readonly guests?: { readonly max: number; readonly price: Pence };
	/** One line: when it runs. */
	readonly when: string;
	readonly summary: string;
	readonly details: readonly { readonly heading: string; readonly items: readonly string[] }[];
	readonly notes: readonly string[];
	readonly slots: readonly WeeklySlot[];
	readonly termTimeOnly: boolean;
	/** Places per slot. Sample figure for the prototype, not the park's real capacity. */
	readonly capacity: number;
	/** The colour the park's own booking calendar uses for this kind of session. */
	readonly colour: string;
	readonly photo: PhotoId;
	/** Where the booking is completed today. */
	readonly officialPath: string;
}

const EVERY_DAY = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const WEEKDAYS_ONLY = ["mon", "tue", "wed", "thu", "fri"] as const;

const COLOUR = {
	day: "#1d71b8",
	evening: "#213a8f",
	pass: "#384f9a",
	academy: "#ec6b29",
	beginners: "#00a199",
} as const;

const BEGINNERS_NOTE = "Beginners: book Beginners Only for a safer session.";

/**
 * Sessions, passes and lessons, with times and prices as published on baysixty6.com
 * (timetable and price list, 2025; one to one price as shown on the home page, December 2026).
 */
export const bookables = {
	"day-session": {
		title: "Day Session",
		category: "skate-park",
		group: "Sessions",
		price: pounds(8),
		priceIsFrom: false,
		when: "Every day between 12pm and 6pm, in two hour blocks",
		summary: "Skate park entry for a two hour block: 12 to 2, 2 to 4 or 4 to 6.",
		details: [
			{
				heading: "Skate park entry",
				items: ["Two hour block", "Indoor and outdoor park", "All wheels welcome"],
			},
		],
		notes: [BEGINNERS_NOTE],
		slots: [
			{ days: EVERY_DAY, start: at(12), end: at(14) },
			{ days: EVERY_DAY, start: at(14), end: at(16) },
			{ days: ["mon", "wed", "thu", "fri", "sat", "sun"], start: at(16), end: at(18) },
		],
		termTimeOnly: false,
		capacity: 50,
		colour: COLOUR.day,
		photo: "wide",
		officialPath: "/product/day-session/",
	},
	"evening-session": {
		title: "Evening Session",
		category: "skate-park",
		group: "Sessions",
		price: pounds(10),
		priceIsFrom: false,
		when: "Every day from 6pm to 9pm, or 10pm on late nights",
		summary: "Skate park entry for the whole evening, from 6pm until close.",
		details: [
			{
				heading: "Skate park entry",
				items: ["Open until 9pm", "Late sessions until 10pm on Tuesday, Wednesday and Thursday"],
			},
		],
		notes: ["Beginners: book Beginners Only or a 4 to 6pm Day Session for a safer session."],
		slots: [
			{ days: ["mon", "fri", "sat", "sun"], start: at(18), end: at(21) },
			{ days: ["tue", "wed", "thu"], start: at(18), end: at(22) },
		],
		termTimeOnly: false,
		capacity: 75,
		colour: COLOUR.evening,
		photo: "night",
		officialPath: "/product/evening-session/",
	},
	"beginners-only": {
		title: "Beginners Only",
		category: "skate-park",
		group: "Sessions",
		price: pounds(8),
		priceIsFrom: false,
		when: "Saturday and Sunday, 10am to 12pm",
		summary:
			"Early sessions with the park to yourselves: beginners only, before the doors open at noon.",
		details: [
			{
				heading: "Skate park entry",
				items: ["Two hours, 10am to 12pm", "Beginners only on the course"],
			},
		],
		notes: [],
		slots: [{ days: ["sat", "sun"], start: at(10), end: at(12) }],
		termTimeOnly: false,
		capacity: 40,
		colour: COLOUR.beginners,
		photo: "ledges",
		officialPath: "/product/beginners-only/",
	},
	"after-school-club": {
		title: "After School Club",
		category: "skate-park",
		group: "Clubs",
		price: pounds(3),
		priceIsFrom: false,
		when: "Monday to Friday, 4pm to 6pm, term time only",
		summary: "Two hours in the park after school, at a subsidised price.",
		details: [{ heading: "Skate park entry", items: ["4pm to 6pm", "Term time only"] }],
		notes: [],
		slots: [{ days: WEEKDAYS_ONLY, start: at(16), end: at(18) }],
		termTimeOnly: true,
		capacity: 50,
		colour: COLOUR.day,
		photo: "wide",
		officialPath: "/product/after-school-club/",
	},
	"day-pass": {
		title: "Day Pass",
		category: "skate-park",
		group: "Passes",
		price: pounds(14),
		priceIsFrom: false,
		when: "Every day, 12pm to 6pm",
		summary: "Stay for all three Day Sessions on one ticket.",
		details: [{ heading: "Skate park entry", items: ["12pm to 6pm", "Come and go as you like"] }],
		notes: [BEGINNERS_NOTE],
		slots: [{ days: EVERY_DAY, start: at(12), end: at(18) }],
		termTimeOnly: false,
		capacity: 10,
		colour: COLOUR.pass,
		photo: "daylight",
		officialPath: "/product/day-pass/",
	},
	"day-evening-pass": {
		title: "Day & Evening Pass",
		category: "skate-park",
		group: "Passes",
		price: pounds(18),
		priceIsFrom: false,
		when: "Every day, 12pm to 9pm",
		summary: "Open to close on one ticket.",
		details: [{ heading: "Skate park entry", items: ["12pm to 9pm", "Come and go as you like"] }],
		notes: [BEGINNERS_NOTE],
		slots: [{ days: EVERY_DAY, start: at(12), end: at(21) }],
		termTimeOnly: false,
		capacity: 10,
		colour: COLOUR.pass,
		photo: "daylight",
		officialPath: "/product/day-evening-pass/",
	},
	"group-skateboard-lesson-adult-beginners": {
		title: "Group Skateboard Lesson – Adult Beginners",
		category: "skate-academy",
		group: "Group Lessons",
		price: pounds(22),
		priceIsFrom: false,
		doorPrice: pounds(25),
		when: "Every Monday, 6:30pm to 8pm",
		summary: "Group skateboard lesson for 90 minutes, with entry to the Monday Evening Session.",
		details: [
			{
				heading: "Skate Academy instruction",
				items: ["Experienced instructors", "DBS checked", "1st aid"],
			},
			{
				heading: "Skate park entry",
				items: [
					"Entry included: Monday Evening Session, 6pm to 9pm",
					"Doors open at 6pm for kit and registration",
				],
			},
		],
		notes: [],
		slots: [{ days: ["mon"], start: at(18, 30), end: at(20) }],
		termTimeOnly: false,
		capacity: 20,
		colour: COLOUR.academy,
		photo: "ledges",
		officialPath: "/product/group-skateboard-lesson-adult-beginners/",
	},
	"one-to-one-skateboard-lesson": {
		title: "One to One Skateboard Lesson",
		category: "skate-academy",
		group: "One to One",
		price: pounds(50),
		priceIsFrom: true,
		guests: { max: 4, price: pounds(20) },
		when: "One hour, any day the park is open",
		summary: "One person for one hour with one instructor. Add up to four guests.",
		details: [
			{
				heading: "Skate Academy instruction",
				items: ["Experienced instructors", "DBS checked", "1st aid"],
			},
		],
		notes: [],
		slots: [13, 14, 15, 16, 17].map((hour) => ({
			days: EVERY_DAY,
			start: at(hour),
			end: at(hour + 1),
		})),
		termTimeOnly: false,
		capacity: 1,
		colour: COLOUR.academy,
		photo: "ledges",
		officialPath: "/product/one-to-one-skateboard-lesson/",
	},
} as const satisfies Record<string, Bookable>;

export type BookingSlug = keyof typeof bookables;

export const BOOKING_SLUGS = Object.keys(bookables) as readonly BookingSlug[];

export const isBookingSlug = (value: string): value is BookingSlug =>
	Object.hasOwn(bookables, value);

export const bookable = (slug: BookingSlug): Bookable => bookables[slug];

export const officialUrl = (slug: BookingSlug): string =>
	`${OFFICIAL_SITE}${bookables[slug].officialPath}`;
