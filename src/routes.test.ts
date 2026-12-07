import { describe, expect, it } from "vitest";
import { href, matchLocation, matchRoute, PAGE_ROUTES, pageMeta, toPath } from "./routes.ts";

describe("routes", () => {
	it("matches paths below the site root", () => {
		expect(matchRoute("")).toEqual({ name: "home" });
		expect(matchRoute("/index.html")).toEqual({ name: "home" });
		expect(matchRoute("book/")).toEqual({ name: "bookings" });
		expect(matchRoute("book/day-session/")).toEqual({ name: "booking", slug: "day-session" });
		expect(matchRoute("book/day-session")).toEqual({ name: "booking", slug: "day-session" });
	});

	it("sends everything else to the not found page", () => {
		expect(matchRoute("book/surf-lesson/")).toEqual({ name: "notFound" });
		expect(matchRoute("book/day-session/extra/")).toEqual({ name: "notFound" });
		expect(matchRoute("shop/")).toEqual({ name: "notFound" });
		// Inherited object keys are not sessions.
		expect(matchRoute("book/constructor/")).toEqual({ name: "notFound" });
	});

	it("round-trips every page through its path", () => {
		for (const route of PAGE_ROUTES) {
			expect(matchRoute(toPath(route))).toEqual(route);
			expect(matchLocation(href(route))).toEqual(route);
		}
	});

	it("understands the deployment base", () => {
		const base = import.meta.env.BASE_URL;
		expect(href({ name: "bookings" })).toBe(`${base}book/`);
		expect(matchLocation(base.replace(/\/$/, ""))).toEqual({ name: "home" });
		expect(matchLocation(`${base}book/`)).toEqual({ name: "bookings" });
		expect(matchLocation("/somewhere-else/book/")).toEqual({ name: "notFound" });
	});

	it("gives every page a distinct title", () => {
		const titles = PAGE_ROUTES.map((route) => pageMeta(route).title);
		expect(new Set(titles).size).toBe(titles.length);
	});
});
