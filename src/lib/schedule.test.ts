import { describe, expect, it } from "vitest";
import { bookable } from "../data/bookings.ts";
import {
	bookableDates,
	hoursOn,
	occurrencesOn,
	openStatus,
	sampleAvailability,
	slotsOn,
	upcoming,
} from "./schedule.ts";
import { at, type LondonNow } from "./time.ts";

const december = (day: number) => ({ year: 2026, month: 12, day });
/** Monday 7 December 2026. */
const monday = (hours: number, minutes = 0): LondonNow => ({
	date: december(7),
	minutes: at(hours, minutes),
});

describe("opening hours", () => {
	it("follows the weekly pattern", () => {
		expect(hoursOn(december(7))).toEqual({ open: at(12), close: at(21) });
		expect(hoursOn(december(8))).toEqual({ open: at(12), close: at(22) });
		expect(hoursOn(december(12))).toEqual({ open: at(10), close: at(21) });
	});

	it("stays open late on the first, second and last Friday of the month", () => {
		expect(hoursOn(december(4))?.close).toBe(at(22));
		expect(hoursOn(december(11))?.close).toBe(at(22));
		expect(hoursOn(december(18))?.close).toBe(at(21));
	});

	it("closes for Notting Hill Carnival, the August Bank Holiday Sunday and Monday", () => {
		expect(hoursOn({ year: 2026, month: 8, day: 30 })).toBeNull();
		expect(hoursOn({ year: 2026, month: 8, day: 31 })).toBeNull();
		expect(hoursOn({ year: 2025, month: 8, day: 24 })).toBeNull();
		expect(hoursOn({ year: 2025, month: 8, day: 25 })).toBeNull();
		// The Saturday before, the Tuesday after and other August weekends are ordinary days.
		expect(hoursOn({ year: 2026, month: 8, day: 29 })).not.toBeNull();
		expect(hoursOn({ year: 2026, month: 9, day: 1 })).not.toBeNull();
		expect(hoursOn({ year: 2026, month: 8, day: 23 })).not.toBeNull();
		expect(hoursOn({ year: 2026, month: 8, day: 24 })).not.toBeNull();
	});

	it("closes over Christmas and on New Year's Day", () => {
		expect(hoursOn(december(25))).toBeNull();
		expect(hoursOn({ year: 2027, month: 1, day: 1 })).toBeNull();
	});
});

describe("openStatus", () => {
	it("is open during opening hours", () => {
		expect(openStatus(monday(16))).toEqual({ state: "open", closes: at(21) });
	});

	it("points at the next opening when closed", () => {
		expect(openStatus(monday(9))).toEqual({ state: "closed", opens: at(12), inDays: 0 });
		expect(openStatus(monday(21))).toEqual({ state: "closed", opens: at(12), inDays: 1 });
	});

	it("skips the Christmas closure", () => {
		const lateOnThe23rd: LondonNow = { date: december(23), minutes: at(23) };
		expect(openStatus(lateOnThe23rd)).toEqual({ state: "closed", opens: at(10), inDays: 4 });
	});
});

describe("sessions", () => {
	it("ends Day Sessions at 4pm on Tuesdays", () => {
		const blocks = occurrencesOn(december(8), ["day-session"]).map(({ start, end }) => [
			start,
			end,
		]);
		expect(blocks).toEqual([
			[at(12), at(14)],
			[at(14), at(16)],
		]);
	});

	it("lists what starts in the next 24 hours, plus what has only just begun", () => {
		const list = upcoming(monday(16, 5)).map(
			({ slug, date, start }) => `${slug} ${date.day} ${start / 60}`,
		);
		expect(list).toContain("day-session 7 16");
		expect(list).toContain("evening-session 7 18");
		expect(list).toContain("group-skateboard-lesson-adult-beginners 7 18.5");
		expect(list).toContain("day-session 8 12");
		expect(list).not.toContain("day-session 7 14");
		expect(list).not.toContain("evening-session 8 18");
	});

	it("offers only slots that have not started", () => {
		expect(slotsOn("day-session", december(7), monday(13)).map(({ start }) => start)).toEqual([
			at(14),
			at(16),
		]);
	});

	it("offers the next nine days of dates", () => {
		const lesson = "group-skateboard-lesson-adult-beginners";
		expect(bookableDates(lesson, monday(10)).map(({ day }) => day)).toEqual([7, 14]);
		expect(bookableDates(lesson, monday(19)).map(({ day }) => day)).toEqual([14]);
		expect(bookableDates("day-session", monday(10))).toHaveLength(9);
	});

	it("gives each slot a stable sample availability within capacity", () => {
		for (const occurrence of occurrencesOn(december(8))) {
			const left = sampleAvailability(occurrence);
			expect(left).toBe(sampleAvailability(occurrence));
			expect(left).toBeGreaterThanOrEqual(1);
			expect(left).toBeLessThanOrEqual(bookable(occurrence.slug).capacity);
		}
	});
});
