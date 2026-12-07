import { type BookingSlug, bookable } from "../data/bookings.ts";
import { formatPrice } from "../lib/money.ts";
import { link } from "../links.ts";
import { href } from "../routes.ts";

interface Lesson {
	readonly name: string;
	readonly price: string;
	readonly href: string;
	readonly detail: string;
}

function lesson(slug: BookingSlug): Lesson {
	const item = bookable(slug);
	return {
		name: item.title,
		price: `${item.priceIsFrom ? "From " : ""}${formatPrice(item.price)}`,
		href: href({ name: "booking", slug }),
		detail: item.when,
	};
}

/** What the Skate Academy offers, as listed on the home page in December 2026. */
const LESSONS: readonly Lesson[] = [
	lesson("one-to-one-skateboard-lesson"),
	{
		name: "One to One Inline Lesson",
		price: "From £50",
		href: link("/product/one-to-one-inline-lesson/"),
		detail: "One hour with one instructor",
	},
	{
		name: "10 for 9 One to One Skateboard Lessons",
		price: "£450 – £900",
		href: link("/product/10-for-9-one-to-one-skateboard-lessons/"),
		detail: "Ten lessons for the price of nine",
	},
	lesson("group-skateboard-lesson-adult-beginners"),
	{
		name: "Group Skateboard Lesson – Beginners Only",
		price: "£15",
		href: link("/product/group-skateboard-lesson-beginners-only/"),
		detail: "Saturday and Sunday, 10:30am to 12pm",
	},
	{
		name: "Skate Camp Day Pass",
		price: "£50",
		href: link("/product/skate-camp-day-pass/"),
		detail: "Christmas camp: 17–18 and 21–23 December",
	},
	{
		name: "Free Girls Skateboard Session",
		price: "Free",
		href: link("/product/free-girls-skateboard-session/"),
		detail: "Girls Night, first Friday of the month",
	},
];

export function LessonList() {
	return (
		<ul className="price-list">
			{LESSONS.map((item) => (
				<li key={item.name}>
					<a href={item.href}>
						<span>
							<strong>{item.name}</strong>
							<small>{item.detail}</small>
						</span>
						<span className="price-list__price">{item.price}</span>
					</a>
				</li>
			))}
		</ul>
	);
}
