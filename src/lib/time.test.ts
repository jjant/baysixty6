import { describe, expect, it } from "vitest";
import {
	addDays,
	at,
	daysBetween,
	formatDate,
	formatDuration,
	formatRange,
	formatTime,
	isLastOfMonth,
	isoDate,
	londonNow,
	parseIsoDate,
	weekdayOf,
	weekOfMonth,
} from "./time.ts";

describe("londonNow", () => {
	it("matches UTC in winter", () => {
		expect(londonNow(new Date("2026-12-07T16:05:00Z"))).toEqual({
			date: { year: 2026, month: 12, day: 7 },
			minutes: at(16, 5),
		});
	});

	it("is an hour ahead of UTC in summer", () => {
		expect(londonNow(new Date("2026-07-01T11:30:00Z")).minutes).toBe(at(12, 30));
	});

	it("rolls over to the next London day before UTC does in summer", () => {
		expect(londonNow(new Date("2026-06-30T23:30:00Z"))).toEqual({
			date: { year: 2026, month: 7, day: 1 },
			minutes: at(0, 30),
		});
	});
});

describe("calendar arithmetic", () => {
	const monday = { year: 2026, month: 12, day: 7 };

	it("knows the weekday", () => {
		expect(weekdayOf(monday)).toBe("mon");
		expect(weekdayOf({ year: 2026, month: 12, day: 13 })).toBe("sun");
	});

	it("adds days across month and year ends", () => {
		expect(addDays({ year: 2026, month: 12, day: 30 }, 3)).toEqual({
			year: 2027,
			month: 1,
			day: 2,
		});
		expect(addDays(monday, -7)).toEqual({ year: 2026, month: 11, day: 30 });
	});

	it("counts days between dates", () => {
		expect(daysBetween(monday, { year: 2026, month: 12, day: 15 })).toBe(8);
		expect(daysBetween(monday, { year: 2026, month: 12, day: 6 })).toBe(-1);
	});

	it("finds first and last weekdays of a month", () => {
		expect(weekOfMonth({ year: 2026, month: 12, day: 4 })).toBe(1);
		expect(weekOfMonth({ year: 2026, month: 12, day: 11 })).toBe(2);
		expect(isLastOfMonth({ year: 2026, month: 12, day: 25 })).toBe(true);
		expect(isLastOfMonth({ year: 2026, month: 12, day: 18 })).toBe(false);
	});

	it("round-trips ISO dates and rejects impossible ones", () => {
		expect(parseIsoDate(isoDate(monday))).toEqual(monday);
		expect(parseIsoDate("2026-02-31")).toBeNull();
		expect(parseIsoDate("7 Dec 2026")).toBeNull();
	});
});

describe("formatting", () => {
	it("writes times the way the park does", () => {
		expect(formatTime(at(12))).toBe("12pm");
		expect(formatTime(at(18, 30))).toBe("6:30pm");
		expect(formatTime(at(10))).toBe("10am");
		expect(formatTime(at(0))).toBe("12am");
		expect(formatRange(at(18, 30), at(20))).toBe("6:30pm to 8pm");
	});

	it("writes durations and dates", () => {
		expect(formatDuration(90)).toBe("1h 30m");
		expect(formatDuration(120)).toBe("2h");
		expect(formatDate({ year: 2026, month: 12, day: 7 }, "full")).toBe("Monday 7 December");
	});
});
