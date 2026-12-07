import { describe, expect, it } from "vitest";
import { href, matchLocation, matchRoute, PAGE_ROUTES, pageMeta, toPath } from "./routes.ts";

describe("routes", () => {
	it("matches paths below the site root", () => {
		expect(matchRoute("")).toEqual({ name: "home" });
		expect(matchRoute("/index.html")).toEqual({ name: "home" });
		expect(matchRoute("product-category/bookings/")).toEqual({ name: "bookings" });
		expect(matchRoute("product/day-session/")).toEqual({ name: "booking", slug: "day-session" });
		expect(matchRoute("product/day-session")).toEqual({ name: "booking", slug: "day-session" });
	});

	it("serves the information pages from the paths the park already uses", () => {
		expect(matchRoute("find-us/")).toEqual({ name: "page", id: "find-us" });
		expect(matchRoute("find-us/opening-times/")).toEqual({ name: "page", id: "opening-times" });
		expect(matchRoute("charity/")).toEqual({ name: "page", id: "community" });
		expect(toPath({ name: "page", id: "skate-academy" })).toBe("skate-academy/");
	});

	it("sends everything else to the not found page", () => {
		expect(matchRoute("product/surf-lesson/")).toEqual({ name: "notFound" });
		expect(matchRoute("product/day-session/extra/")).toEqual({ name: "notFound" });
		expect(matchRoute("product/")).toEqual({ name: "notFound" });
		// Inherited object keys are not sessions.
		expect(matchRoute("product/constructor/")).toEqual({ name: "notFound" });
	});

	it("round-trips every page through its path", () => {
		for (const route of PAGE_ROUTES) {
			expect(matchRoute(toPath(route))).toEqual(route);
			expect(matchLocation(href(route))).toEqual(route);
		}
	});

	it("understands the deployment base", () => {
		const base = import.meta.env.BASE_URL;
		expect(href({ name: "bookings" })).toBe(`${base}product-category/bookings/`);
		expect(matchLocation(base.replace(/\/$/, ""))).toEqual({ name: "home" });
		expect(matchLocation(`${base}product-category/bookings/`)).toEqual({ name: "bookings" });
		expect(matchLocation("/somewhere-else/product-category/bookings/")).toEqual({
			name: "notFound",
		});
	});

	it("gives every page a distinct title", () => {
		const titles = PAGE_ROUTES.map((route) => pageMeta(route).title);
		expect(new Set(titles).size).toBe(titles.length);
	});
});
