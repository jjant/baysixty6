import { type Pence, pounds } from "../lib/money.ts";

/** The live site. Anything this prototype does not rebuild links straight to it. */
export const OFFICIAL_SITE = "https://www.baysixty6.com";

export const official = (path: string): string => `${OFFICIAL_SITE}${path}`;

export const INSTAGRAM = "https://www.instagram.com/baysixty6_skatepark/";

export const ADDRESS = {
	name: "BAYSIXTY6 Skate Park",
	street: "Bay 66, Acklam Road",
	district: "North Kensington",
	city: "London",
	postcode: "W10 5YU",
	country: "GB",
	latitude: 51.520663,
	longitude: -0.204947,
} as const;

/** The address as it is written on an envelope, one line each. */
export const ADDRESS_LINES = [
	ADDRESS.street,
	ADDRESS.district,
	ADDRESS.city,
	ADDRESS.postcode,
] as const;

/** The park's reception desk. */
export const PHONE = {
	label: "020 8969 4669",
	international: "+44 20 8969 4669",
	href: "tel:+442089694669",
} as const;

export const TRANSPORT = {
	tube: {
		lines: [
			{ name: "Circle", colour: "#ffd329", ink: "#000000" },
			{ name: "Hammersmith & City", colour: "#f4a9be", ink: "#000000" },
		],
		stations: ["Ladbroke Grove", "Westbourne Park"],
	},
	bus: ["7", "23", "28", "31", "52", "295", "328"],
} as const;

export const ACCOUNT_LINKS = {
	join: official("/new-membership-registration/"),
	signIn: official("/login/"),
	memberSignIn: official("/membership-account/"),
	myBookings: official("/my-account/bookings/"),
	cart: official("/cart/"),
	search: official("/?s="),
} as const;

export interface NavItem {
	readonly label: string;
	readonly href: string;
	readonly children?: readonly NavItem[];
}

/** The main menu, as it is on baysixty6.com. */
export const MAIN_NAV: readonly NavItem[] = [
	{
		label: "Info",
		href: official("/find-us/"),
		children: [
			{ label: "Find Us", href: official("/find-us/") },
			{ label: "Register To Use The Park", href: official("/membership-registration/") },
			{ label: "Opening Times", href: official("/find-us/opening-times/") },
			{ label: "Prices", href: official("/find-us/prices/") },
			{ label: "Equipment Hire", href: official("/find-us/equipment-hire/") },
			{ label: "Venue Hire", href: official("/find-us/venue-hire/") },
			{ label: "On Site", href: official("/find-us/on-site/") },
			{ label: "Rules", href: official("/find-us/rules/") },
		],
	},
	{
		label: "Skate Academy",
		href: official("/skate-academy/"),
		children: [
			{ label: "Book Lessons", href: official("/product-category/bookings/skate-academy/") },
			{ label: "Meet Our Instructors", href: official("/meet-our-instructors/") },
			{ label: "Beginner Only Sessions", href: official("/skate-academy/beginner-sessions/") },
			{
				label: "One to One and Private Group Lessons",
				href: official("/skate-academy/one-to-one-and-private-group-skateboard-lessons/"),
			},
			{ label: "Skate Camp Day Pass", href: official("/product/skate-camp-day-pass/") },
		],
	},
	{
		label: "Skate Shop",
		href: official("/shop/"),
		children: [
			{ label: "All Skate Shop", href: official("/shop/") },
			{ label: "Sale", href: official("/product-category/skate-shop/sale/") },
			{ label: "Hardware", href: official("/product-category/skate-shop/hardware/") },
			{ label: "Protection", href: official("/product-category/skate-shop/protection/") },
			{ label: "Shoes", href: official("/product-category/skate-shop/shoes/") },
			{ label: "Clothing", href: official("/product-category/skate-shop/clothing/") },
			{ label: "Brands", href: official("/product-category/skate-shop/brands/") },
			{ label: "Accessories", href: official("/product-category/skate-shop/accessories/") },
		],
	},
	{ label: "Community", href: official("/charity/") },
	{ label: "Blog", href: official("/blog/") },
];

export const FOOTER_LINKS: readonly NavItem[] = [
	{ label: "Skate Shop", href: official("/shop/") },
	{ label: "Blog", href: official("/blog/") },
	{ label: "About", href: official("/about/") },
	{ label: "Terms and Conditions", href: official("/find-us/terms-and-conditions/") },
	{ label: "Privacy Policy", href: official("/find-us/privacy-policy/") },
];

export interface Promo {
	readonly title: string;
	readonly text: string;
	readonly action: string;
	readonly href: string;
}

/** What the home page slider is announcing right now (December 2026). */
export const PROMOS: readonly Promo[] = [
	{
		title: "Drop In to Skate Camp Christmas 2026",
		text: "Learn to skateboard this Christmas",
		action: "Read more / book now",
		href: official("/skate-park/drop-in-to-skate-camp-christmas-2026/"),
	},
	{
		title: "Group Lessons",
		text: "Beginners Only ¦ Adult Beginners ¦ Girls Night",
		action: "Book a group lesson",
		href: official("/product-category/bookings/skate-academy/group-lessons/"),
	},
	{
		title: "Girls Night",
		text: "First Friday of the month, until 10pm",
		action: "Book now",
		href: official("/product/girls-night/"),
	},
	{
		title: "Vans arrive at BAYSIXTY6 Skate Shop",
		text: "Seasonal drops of skateboarding shoes, apparel and accessories",
		action: "Read more / order now",
		href: official("/skate-park/vans-arrive-at-baysixty6-skate-shop/"),
	},
];

export interface ShopProduct {
	readonly name: string;
	readonly price: Pence;
	readonly path: string;
}

/** "New in the Shop", as listed on the home page in December 2026. */
export const NEW_IN_SHOP: readonly ShopProduct[] = [
	{
		name: "Slappy ST1 Classic Inverted Skateboard Trucks Polished",
		price: pounds(60),
		path: "/product/slappy-st1-classic-inverted-skateboard-trucks-polished/",
	},
	{
		name: "World Industries Complete",
		price: pounds(85),
		path: "/product/world-industries-complete/",
	},
	{
		name: "Vans Youth Boxed PO Hoodie Black",
		price: pounds(50),
		path: "/product/vans-youth-boxed-po-hoodie-black/",
	},
	{
		name: "Vans Skate Half Cab Wafflecup Shoes Black White",
		price: pounds(85),
		path: "/product/vans-skate-half-cab-wafflecup-shoes-black-white/",
	},
	{
		name: "Vans Kids Sk8-Mid Reissue V Shoes Black White",
		price: pounds(53),
		path: "/product/vans-kids-sk8-mid-reissue-v-shoes-black-white/",
	},
	{
		name: "Chocolate OG Chunk Scripture Complete Skateboard",
		price: pounds(100),
		path: "/product/chocolate-og-chunk-scripture-complete-skateboard/",
	},
	{
		name: "Royal FC Ultra Light Skateboard Trucks Silver",
		price: pounds(65),
		path: "/product/royal-fc-ultra-light-skateboard-trucks-silver-at-baysixty6-skate-shop/",
	},
	{
		name: "Bullet Triple Padset Revert Combo Junior Black",
		price: pounds(30),
		path: "/product/bullet-triple-padset-revert-combo-junior-black-osfa-jnr/",
	},
	{
		name: "187 Killer Pads Jr. Six Pack Set Camo",
		price: pounds(55),
		path: "/product/187-killer-pads-jr-six-pack-set-camo/",
	},
	{
		name: "DVS Comanche Skate Shoes Charcoal Print",
		price: pounds(80),
		path: "/product/dvs-comanche-skate-shoes-charcoal-print/",
	},
	{
		name: "Vans Skate 2 Wayvee Shoes Black Grey",
		price: pounds(90),
		path: "/product/vans-skate-2-wayvee-shoes-black-grey/",
	},
	{
		name: "Vans Skate Safe Low Shoes Chocolate",
		price: pounds(85),
		path: "/product/vans-skate-safe-low-shoes-chocolate/",
	},
	{
		name: "Vans Skate Old Skool 36+ Shoes Incense",
		price: pounds(70),
		path: "/product/vans-skate-old-skool-36-shoes-incense/",
	},
	{
		name: "Vans Skate Rowan Z3 Shoes Black White",
		price: pounds(90),
		path: "/product/vans-skate-rowan-z3-shoes-black-white/",
	},
	{
		name: "Vans Skate Rowan Z3 Shoes Beige",
		price: pounds(90),
		path: "/product/vans-skate-rowan-z3-shoes-beige/",
	},
	{
		name: "Vans Kids Old Skool Shoes Black White",
		price: pounds(40),
		path: "/product/vans-kids-old-skool-shoes-black-white/",
	},
];

export const SHOP_CATEGORIES: readonly NavItem[] = [
	{ label: "Decks", href: official("/product-category/skate-shop/hardware/decks/") },
	{ label: "Wheels", href: official("/product-category/skate-shop/hardware/wheels/") },
	{ label: "Trucks", href: official("/product-category/skate-shop/hardware/trucks/") },
	{ label: "Completes", href: official("/product-category/skate-shop/hardware/complete/") },
	{ label: "Helmets & pads", href: official("/product-category/skate-shop/protection/") },
	{ label: "Shoes", href: official("/product-category/skate-shop/shoes/") },
	{ label: "Clothing", href: official("/product-category/skate-shop/clothing/") },
	{ label: "Gift cards", href: official("/product/baysixty6-gift-card/") },
];

export interface RegularNight {
	readonly name: string;
	readonly when: string;
	readonly price: Pence;
	readonly note?: string;
	readonly path: string;
}

/** Regular nights and their entry prices, from the park's price list. */
export const REGULAR_NIGHTS: readonly RegularNight[] = [
	{
		name: "Skateboard Night",
		when: "Every Wednesday, 6pm to 10pm",
		price: pounds(8),
		note: "Skateboards only",
		path: "/product/skateboard-night-2/",
	},
	{
		name: "Girls Night",
		when: "First Friday of the month, to 10pm",
		price: pounds(8),
		path: "/product/girls-night/",
	},
	{
		name: "Queer + Transkaters Night",
		when: "Second Friday of the month, to 10pm",
		price: pounds(8),
		path: "/product/queer-transkaters-night/",
	},
	{
		name: "Old Man Nite",
		when: "Last Friday of the month, to 10pm",
		price: pounds(12),
		note: "30 and over. Burger and drink included",
		path: "/product/old-man-nite/",
	},
];

export interface HireItem {
	readonly name: string;
	readonly note?: string;
	readonly price: Pence;
}

/** Equipment hire at reception, from the park's hire page and hire products. */
export const EQUIPMENT_HIRE: readonly HireItem[] = [
	{ name: "Skateboard", price: pounds(5) },
	{ name: "Scooter", note: "Park ready", price: pounds(5) },
	{ name: "Helmet", price: pounds(3) },
	{ name: "Pad Pack", price: pounds(3) },
	{ name: "Pro-Tec-tion Pack", note: "Helmet and pads", price: pounds(5) },
	{ name: "Hire Pack", note: "Skateboard, helmet and pads", price: pounds(10) },
];

/** Returned when the equipment comes back. */
export const HIRE_DEPOSIT: Pence = pounds(10);
