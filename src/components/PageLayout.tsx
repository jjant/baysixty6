import type { ReactNode } from "react";
import { type PageId, pages, parentOf } from "../data/pages.ts";
import { link } from "../links.ts";
import { useCurrentHref } from "../router.tsx";
import { href } from "../routes.ts";
import { Breadcrumb } from "./Breadcrumb.tsx";

/** The "More Info" list that sits beside every information page on the current site. */
const MORE_INFO: readonly { readonly label: string; readonly path: string }[] = [
	{ label: "Find Us", path: "/find-us/" },
	{ label: "Opening Times", path: "/find-us/opening-times/" },
	{ label: "Prices", path: "/find-us/prices/" },
	{ label: "Registration", path: "/membership-registration/" },
	{ label: "Equipment Hire", path: "/find-us/equipment-hire/" },
	{ label: "Venue Hire", path: "/find-us/venue-hire/" },
	{ label: "On Site", path: "/find-us/on-site/" },
	{ label: "Rules", path: "/find-us/rules/" },
	{ label: "Skate Academy", path: "/skate-academy/" },
	{ label: "Community", path: "/charity/" },
	{ label: "About", path: "/about/" },
];

interface PageLayoutProps {
	readonly id: PageId;
	/** One or two sentences under the title. */
	readonly lead?: ReactNode;
	readonly children: ReactNode;
}

/** Title, breadcrumb and side menu shared by the information pages. */
export function PageLayout({ id, lead, children }: PageLayoutProps) {
	const current = useCurrentHref();
	const parent = parentOf(id);
	const trail = [
		...(parent === null
			? []
			: [{ label: pages[parent].title, href: href({ name: "page", id: parent }) }]),
		{ label: pages[id].title },
	];

	return (
		<>
			<div className="container page-head">
				<Breadcrumb trail={trail} />
				<h1>{pages[id].title}</h1>
				{lead && <p className="lead">{lead}</p>}
			</div>
			<div className="container page">
				<div className="page__main prose">{children}</div>
				<nav className="page__more" aria-labelledby="more-info">
					<h2 id="more-info">More info</h2>
					<ul>
						{MORE_INFO.map((item) => {
							const url = link(item.path);
							return (
								<li key={item.path}>
									<a href={url} aria-current={url === current ? "page" : undefined}>
										{item.label}
									</a>
								</li>
							);
						})}
					</ul>
				</nav>
			</div>
		</>
	);
}
