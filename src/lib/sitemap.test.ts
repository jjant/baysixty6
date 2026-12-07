import { describe, expect, it } from "vitest";
import { robotsTxt, sitemapXml } from "./sitemap.ts";

describe("sitemap", () => {
	it("lists every URL once, escaped for XML", () => {
		const xml = sitemapXml(["https://example.org/", "https://example.org/a/?b=1&c=2"]);
		expect(xml).toContain("<url><loc>https://example.org/</loc></url>");
		expect(xml).toContain("<loc>https://example.org/a/?b=1&amp;c=2</loc>");
		expect(xml.match(/<url>/g)).toHaveLength(2);
		expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
	});

	it("points crawlers at the sitemap", () => {
		expect(robotsTxt("https://example.org/sitemap.xml")).toBe(
			"User-agent: *\nAllow: /\n\nSitemap: https://example.org/sitemap.xml\n",
		);
	});
});
