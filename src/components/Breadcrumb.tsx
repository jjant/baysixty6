import { absoluteUrl } from "../config.ts";
import { breadcrumbSchema } from "../lib/structured-data.ts";
import { href } from "../routes.ts";
import { JsonLd } from "./JsonLd.tsx";

export interface BreadcrumbItem {
	readonly label: string;
	/** Root-relative link. Left out for the current page and for levels with no page of their own. */
	readonly href?: string;
}

/** The trail from the home page down to this one, for people and for search engines. */
export function Breadcrumb({ trail }: { trail: readonly BreadcrumbItem[] }) {
	const items = [{ label: "Home", href: href({ name: "home" }) }, ...trail];
	const last = items.length - 1;
	// Search engines only want levels they can link to, plus the page itself.
	const crumbs = items
		.filter((item, index) => item.href !== undefined || index === last)
		.map((item) => ({
			name: item.label,
			...(item.href === undefined ? {} : { url: absoluteUrl(item.href) }),
		}));

	return (
		<nav className="breadcrumb" aria-label="Breadcrumb">
			<ol>
				{items.map((item, index) => (
					<li key={item.label} aria-current={index === last ? "page" : undefined}>
						{item.href === undefined ? item.label : <a href={item.href}>{item.label}</a>}
					</li>
				))}
			</ol>
			<JsonLd schema={breadcrumbSchema(crumbs)} />
		</nav>
	);
}
