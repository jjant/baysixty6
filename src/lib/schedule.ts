import { BOOKING_SLUGS, type Bookable, type BookingSlug, bookable } from "../data/bookings.ts";
import {
	addDays,
	at,
	type CalendarDate,
	daysBetween,
	isLastOfMonth,
	isoDate,
	type LondonNow,
	MINUTES_PER_DAY,
	type Minutes,
	type Weekday,
	weekdayOf,
	weekOfMonth,
} from "./time.ts";

/** Bookings open this many days ahead, today included. */
export const BOOKING_WINDOW_DAYS = 9;

export interface Occurrence {
	readonly slug: BookingSlug;
	readonly date: CalendarDate;
	readonly start: Minutes;
	readonly end: Minutes;
}

interface Hours {
	readonly open: Minutes;
	readonly close: Minutes;
}

/** Regular opening hours. Some Fridays run an hour later: see `hoursOn`. */
export const WEEKLY_HOURS = {
	mon: { open: at(12), close: at(21) },
	tue: { open: at(12), close: at(22) },
	wed: { open: at(12), close: at(22) },
	thu: { open: at(12), close: at(22) },
	fri: { open: at(12), close: at(21) },
	sat: { open: at(10), close: at(21) },
	sun: { open: at(10), close: at(21) },
} as const satisfies Record<Weekday, Hours>;

/**
 * Notting Hill Carnival runs past the door on the Sunday and Monday of the August
 * Bank Holiday weekend: the last Monday of August and the day before it.
 */
function isCarnival(date: CalendarDate): boolean {
	const weekday = weekdayOf(date);
	if (weekday === "mon") return date.month === 8 && isLastOfMonth(date);
	return weekday === "sun" && isCarnival(addDays(date, 1));
}

/** Christmas Eve, Christmas Day, Boxing Day, New Year's Day and Notting Hill Carnival. */
export const isClosedDay = (date: CalendarDate): boolean =>
	(date.month === 12 && date.day >= 24 && date.day <= 26) ||
	(date.month === 1 && date.day === 1) ||
	isCarnival(date);

/** Girls Night (first Friday), Queer + Transkaters Night (second) and Old Man Nite (last) run to 10pm. */
const isLateFriday = (date: CalendarDate): boolean =>
	weekdayOf(date) === "fri" && (weekOfMonth(date) <= 2 || isLastOfMonth(date));

export function hoursOn(date: CalendarDate): Hours | null {
	if (isClosedDay(date)) return null;
	const hours = WEEKLY_HOURS[weekdayOf(date)];
	return isLateFriday(date) ? { ...hours, close: at(22) } : hours;
}

export type OpenStatus =
	| { readonly state: "open"; readonly closes: Minutes }
	| { readonly state: "closed"; readonly opens: Minutes; readonly inDays: number };

export function openStatus(now: LondonNow): OpenStatus {
	const today = hoursOn(now.date);
	if (today && now.minutes >= today.open && now.minutes < today.close) {
		return { state: "open", closes: today.close };
	}
	const startFrom = today && now.minutes < today.open ? 0 : 1;
	// Four closed days in a row is the longest gap in the calendar.
	for (let inDays = startFrom; inDays <= 7; inDays++) {
		const hours = hoursOn(addDays(now.date, inDays));
		if (hours) return { state: "closed", opens: hours.open, inDays };
	}
	throw new Error("The park never reopens: the opening hours table is broken");
}

export function occurrencesOn(date: CalendarDate, slugs = BOOKING_SLUGS): Occurrence[] {
	if (isClosedDay(date)) return [];
	const weekday = weekdayOf(date);
	return slugs
		.flatMap((slug) =>
			(bookable(slug) satisfies Bookable).slots
				.filter((slot) => slot.days.includes(weekday))
				.map((slot) => ({ slug, date, start: slot.start, end: slot.end })),
		)
		.sort((a, b) => a.start - b.start || a.end - b.end);
}

/** A session that began this recently can still be walked into, so it stays listed. */
const LATE_ARRIVAL_GRACE: Minutes = 15;

/** Everything starting within the next `windowMinutes`, plus what has only just begun. */
export function upcoming(
	now: LondonNow,
	slugs = BOOKING_SLUGS,
	windowMinutes: Minutes = MINUTES_PER_DAY,
): Occurrence[] {
	const lastDay = Math.ceil((now.minutes + windowMinutes) / MINUTES_PER_DAY);
	const result: Occurrence[] = [];
	for (let offset = 0; offset <= lastDay; offset++) {
		const dayStart = offset * MINUTES_PER_DAY - now.minutes;
		for (const occurrence of occurrencesOn(addDays(now.date, offset), slugs)) {
			const startsIn = dayStart + occurrence.start;
			if (startsIn >= -LATE_ARRIVAL_GRACE && startsIn <= windowMinutes) result.push(occurrence);
		}
	}
	return result;
}

/** The days inside the booking window on which this can still be booked. */
export function bookableDates(slug: BookingSlug, now: LondonNow): CalendarDate[] {
	const dates: CalendarDate[] = [];
	for (let offset = 0; offset < BOOKING_WINDOW_DAYS; offset++) {
		const date = addDays(now.date, offset);
		if (slotsOn(slug, date, now).length > 0) dates.push(date);
	}
	return dates;
}

/** Slots on `date` that have not started yet. */
export function slotsOn(slug: BookingSlug, date: CalendarDate, now: LondonNow): Occurrence[] {
	const isToday = daysBetween(now.date, date) === 0;
	return occurrencesOn(date, [slug]).filter(
		(occurrence) => !isToday || occurrence.start > now.minutes,
	);
}

export const occurrenceKey = ({ slug, date, start }: Occurrence): string =>
	`${slug}@${isoDate(date)}T${start}`;

/**
 * Places left, for the prototype only. A real build reads this from the booking system;
 * here it is derived from the slot itself so the same slot always shows the same number.
 */
export function sampleAvailability(occurrence: Occurrence): number {
	const { capacity } = bookable(occurrence.slug);
	let hash = 0;
	for (const char of occurrenceKey(occurrence)) {
		hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
	}
	const taken = hash % Math.max(1, Math.ceil(capacity * 0.6));
	return Math.max(1, capacity - taken);
}
