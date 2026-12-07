import { describe, expect, it } from "vitest";
import { link, localise } from "./links.ts";
import { href } from "./routes.ts";

describe("links", () => {
	it("stays in this site for pages that have been rebuilt", () => {
		expect(link("/find-us/prices/")).toBe(href({ name: "page", id: "prices" }));
		expect(link("/product/day-session/")).toBe(href({ name: "booking", slug: "day-session" }));
	});

	it("goes to the live site for everything else", () => {
		expect(link("/shop/")).toBe("https://www.baysixty6.com/shop/");
		expect(link("/product/girls-night/")).toBe("https://www.baysixty6.com/product/girls-night/");
	});

	it("rewrites full baysixty6.com URLs and nothing else", () => {
		expect(localise("https://www.baysixty6.com/about/")).toBe(href({ name: "page", id: "about" }));
		expect(localise("https://www.baysixty6.com/?s=")).toBe("https://www.baysixty6.com/?s=");
		expect(localise("https://www.instagram.com/baysixty6_skatepark/")).toBe(
			"https://www.instagram.com/baysixty6_skatepark/",
		);
	});
});
