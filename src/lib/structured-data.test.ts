import { describe, expect, it } from "vitest";
import { BOOKING_SLUGS } from "../data/bookings.ts";
import { bookingSchema, breadcrumbSchema, parkSchema, serializeSchema } from "./structured-data.ts";

const page = { url: "https://example.org/", image: "https://example.org/park.jpg" };

describe("structured data", () => {
	it("groups opening hours by the days that share them", () => {
		const park = parkSchema(page, "A skate park.");
		expect(park["openingHoursSpecification"]).toEqual([
			{
				"@type": "OpeningHoursSpecification",
				dayOfWeek: ["Monday", "Friday"],
				opens: "12:00",
				closes: "21:00",
			},
			{
				"@type": "OpeningHoursSpecification",
				dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
				opens: "12:00",
				closes: "22:00",
			},
			{
				"@type": "OpeningHoursSpecification",
				dayOfWeek: ["Saturday", "Sunday"],
				opens: "10:00",
				closes: "21:00",
			},
		]);
		expect(park["priceRange"]).toBe("£3 to £18");
	});

	it("prices a fixed booking as an offer and an open-ended one as a range", () => {
		expect(bookingSchema("day-session", page)["offers"]).toMatchObject({
			"@type": "Offer",
			price: "8.00",
			priceCurrency: "GBP",
		});
		expect(bookingSchema("one-to-one-skateboard-lesson", page)["offers"]).toMatchObject({
			"@type": "AggregateOffer",
			lowPrice: "50.00",
		});
	});

	it("describes every booking", () => {
		for (const slug of BOOKING_SLUGS) {
			const schema = bookingSchema(slug, page);
			expect(schema["name"]).toBeTruthy();
			expect(schema["description"]).toBeTruthy();
		}
	});

	it("numbers breadcrumbs from one and links all but the page itself", () => {
		const { itemListElement } = breadcrumbSchema([
			{ name: "Home", url: "https://example.org/" },
			{ name: "Bookings" },
		]) as { itemListElement: unknown[] };
		expect(itemListElement).toEqual([
			{ "@type": "ListItem", position: 1, name: "Home", item: "https://example.org/" },
			{ "@type": "ListItem", position: 2, name: "Bookings" },
		]);
	});

	it("cannot be closed early by a value", () => {
		const text = serializeSchema({ name: "</script><script>alert(1)</script>" });
		expect(text).not.toContain("<");
		expect(JSON.parse(text)).toEqual({ name: "</script><script>alert(1)</script>" });
	});
});
