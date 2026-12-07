import { link, localise } from "../links.ts";
import { href } from "../routes.ts";
import { ACCOUNT_LINKS, FOOTER_LINKS, MAIN_NAV, type NavItem, official } from "./site.ts";

const bookings = href({ name: "bookings" });

/** The official list of bookable lessons; its counterpart here is a section of the bookings page. */
const BOOK_LESSONS = official("/product-category/bookings/skate-academy/");

/** Keep a link inside this site when the page it points at has been rebuilt here. */
const local = (item: NavItem): NavItem => ({
	label: item.label,
	href: item.href === BOOK_LESSONS ? `${bookings}#skate-academy` : localise(item.href),
	...(item.children === undefined ? {} : { children: item.children.map(local) }),
});

const [info, ...rest] = MAIN_NAV.map(local);

/** The park's menu, with a Bookings entry added for the pages rebuilt here. */
export const mainNav: readonly NavItem[] = [
	...(info ? [info] : []),
	{
		label: "Bookings",
		href: bookings,
		children: [
			{ label: "Skate Park", href: `${bookings}#skate-park` },
			{ label: "Skate Academy", href: `${bookings}#skate-academy` },
			{ label: "Regular nights", href: `${bookings}#regular-nights` },
			{ label: "My Bookings", href: ACCOUNT_LINKS.myBookings },
		],
	},
	...rest,
];

export const footerLinks: readonly NavItem[] = FOOTER_LINKS.map(local);

export const areaLinks: readonly NavItem[] = [
	{ label: "Skate Park", href: `${bookings}#skate-park` },
	{ label: "Skate Academy", href: `${bookings}#skate-academy` },
	{ label: "Skate Shop", href: link("/shop/") },
];

export const accountLinks: readonly NavItem[] = [
	{ label: "Join Now", href: ACCOUNT_LINKS.join },
	{ label: "Member Sign In", href: ACCOUNT_LINKS.memberSignIn },
	{ label: "My Bookings", href: ACCOUNT_LINKS.myBookings },
];
