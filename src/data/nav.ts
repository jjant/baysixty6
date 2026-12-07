import { href } from "../routes.ts";
import { ACCOUNT_LINKS, MAIN_NAV, type NavItem } from "./site.ts";

const bookings = href({ name: "bookings" });

/** The park's menu, with the booking pages this prototype rebuilds swapped in. */
const [info, ...rest] = MAIN_NAV;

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

export const areaLinks: readonly NavItem[] = [
	{ label: "Skate Park", href: `${bookings}#skate-park` },
	{ label: "Skate Academy", href: `${bookings}#skate-academy` },
	{
		label: "Skate Shop",
		href: MAIN_NAV.find((item) => item.label === "Skate Shop")?.href ?? bookings,
	},
];

export const accountLinks: readonly NavItem[] = [
	{ label: "Join Now", href: ACCOUNT_LINKS.join },
	{ label: "Member Sign In", href: ACCOUNT_LINKS.memberSignIn },
	{ label: "My Bookings", href: ACCOUNT_LINKS.myBookings },
];
