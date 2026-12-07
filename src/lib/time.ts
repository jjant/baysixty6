/**
 * Everything the park publishes is in London wall-clock time, so the site reasons in
 * plain calendar dates and minutes after midnight and only touches a real instant
 * once: when asking "what time is it in London right now?".
 */

/** Minutes after midnight, London wall-clock. */
export type Minutes = number;

export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Weekday = (typeof WEEKDAYS)[number];

/** A calendar day with no time zone attached. `month` is 1-12. */
export interface CalendarDate {
	readonly year: number;
	readonly month: number;
	readonly day: number;
}

export interface LondonNow {
	readonly date: CalendarDate;
	readonly minutes: Minutes;
}

export const MINUTES_PER_DAY = 24 * 60;

/** `at(18, 30)` reads better than `1110` in the timetable data. */
export const at = (hours: number, minutes = 0): Minutes => hours * 60 + minutes;

const londonClock = new Intl.DateTimeFormat("en-GB", {
	timeZone: "Europe/London",
	year: "numeric",
	month: "numeric",
	day: "numeric",
	hour: "numeric",
	minute: "numeric",
	hourCycle: "h23",
});

export function londonNow(instant: Date): LondonNow {
	const parts = londonClock.formatToParts(instant);
	const read = (type: Intl.DateTimeFormatPartTypes): number => {
		const value = Number(parts.find((part) => part.type === type)?.value);
		if (!Number.isInteger(value)) throw new Error(`Could not read "${type}" from the London clock`);
		return value;
	};
	return {
		date: { year: read("year"), month: read("month"), day: read("day") },
		minutes: at(read("hour"), read("minute")),
	};
}

const toUtc = ({ year, month, day }: CalendarDate): Date =>
	new Date(Date.UTC(year, month - 1, day));

const fromUtc = (date: Date): CalendarDate => ({
	year: date.getUTCFullYear(),
	month: date.getUTCMonth() + 1,
	day: date.getUTCDate(),
});

export const addDays = (date: CalendarDate, days: number): CalendarDate =>
	fromUtc(new Date(Date.UTC(date.year, date.month - 1, date.day + days)));

/** Whole days from `from` to `to`; negative when `to` is earlier. */
export const daysBetween = (from: CalendarDate, to: CalendarDate): number =>
	Math.round((toUtc(to).getTime() - toUtc(from).getTime()) / 86_400_000);

export const sameDate = (a: CalendarDate, b: CalendarDate): boolean =>
	a.year === b.year && a.month === b.month && a.day === b.day;

export function weekdayOf(date: CalendarDate): Weekday {
	// getUTCDay() is 0 for Sunday; the timetable week starts on Monday.
	const weekday = WEEKDAYS[(toUtc(date).getUTCDay() + 6) % 7];
	if (weekday === undefined) throw new Error("Weekday index out of range");
	return weekday;
}

/** 1 for the first Friday of the month, 2 for the second, and so on. */
export const weekOfMonth = (date: CalendarDate): number => Math.ceil(date.day / 7);

/** True when there is no later occurrence of this weekday in the same month. */
export const isLastOfMonth = (date: CalendarDate): boolean => addDays(date, 7).month !== date.month;

const pad = (value: number): string => String(value).padStart(2, "0");

/** `2026-12-07`: stable, sortable, safe to store. */
export const isoDate = ({ year, month, day }: CalendarDate): string =>
	`${year}-${pad(month)}-${pad(day)}`;

export function parseIsoDate(value: string): CalendarDate | null {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
	if (!match) return null;
	const date = { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
	// Reject things like 2026-02-31 that the pattern lets through.
	return sameDate(fromUtc(toUtc(date)), date) ? date : null;
}

/** The park's own style: `12pm`, `6:30pm`, `10am`. */
export function formatTime(minutes: Minutes): string {
	const hours24 = Math.floor(minutes / 60) % 24;
	const rest = minutes % 60;
	const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
	const suffix = hours24 < 12 ? "am" : "pm";
	return rest === 0 ? `${hours12}${suffix}` : `${hours12}:${pad(rest)}${suffix}`;
}

export const formatRange = (start: Minutes, end: Minutes): string =>
	`${formatTime(start)} to ${formatTime(end)}`;

const dayFormats = {
	weekday: new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long" }),
	weekdayShort: new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short" }),
	monthShort: new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "short" }),
	full: new Intl.DateTimeFormat("en-GB", {
		timeZone: "UTC",
		weekday: "long",
		day: "numeric",
		month: "long",
	}),
} as const;

export const formatDate = (date: CalendarDate, style: keyof typeof dayFormats): string =>
	dayFormats[style].format(toUtc(date));

/** `1h 30m`, `2h`, `45m`. */
export function formatDuration(minutes: Minutes): string {
	const hours = Math.floor(minutes / 60);
	const rest = minutes % 60;
	if (hours === 0) return `${rest}m`;
	return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}
