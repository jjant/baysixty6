import { SectionHeading } from "../components/SectionHeading.tsx";
import { SessionList } from "../components/SessionList.tsx";
import { Timetable } from "../components/Timetable.tsx";
import { BOOKING_SLUGS, bookable, CATEGORY_LABEL, type Category } from "../data/bookings.ts";
import { official, REGULAR_NIGHTS } from "../data/site.ts";
import { formatPrice } from "../lib/money.ts";
import { BOOKING_WINDOW_DAYS } from "../lib/schedule.ts";
import { href } from "../routes.ts";
import { BookingCard } from "./BookingPage.tsx";

const INTRO = {
	"skate-park": "Pre book your Skate Park entry now.",
	"skate-academy": "Pre book your Skate Academy instruction now.",
} as const satisfies Record<Category, string>;

function CategorySection({ category }: { category: Category }) {
	const slugs = BOOKING_SLUGS.filter((slug) => bookable(slug).category === category);
	return (
		<section className="container band" aria-labelledby={category}>
			<SectionHeading id={category}>{CATEGORY_LABEL[category]}</SectionHeading>
			<p className="lead">{INTRO[category]}</p>
			<div className="booking-cards">
				{slugs.map((slug) => (
					<BookingCard key={slug} slug={slug} />
				))}
			</div>
		</section>
	);
}

export function BookingsPage() {
	return (
		<>
			<div className="container page-head">
				<nav className="breadcrumb" aria-label="Breadcrumb">
					<ol>
						<li>
							<a href={href({ name: "home" })}>Home</a>
						</li>
						<li aria-current="page">Bookings</li>
					</ol>
				</nav>
				<h1>Bookings</h1>
				<p className="lead">
					{BOOKING_WINDOW_DAYS} days and our monthly events available now. Book ahead and save time
					at the door.
				</p>
			</div>
			<section className="container band band--tight">
				<SectionHeading>Next 24 hours</SectionHeading>
				<SessionList />
			</section>
			<CategorySection category="skate-park" />
			<CategorySection category="skate-academy" />
			<section className="band band--alt">
				<div className="container">
					<SectionHeading id="regular-nights">Regular nights</SectionHeading>
					<ul className="price-list price-list--plain price-list--columns">
						{REGULAR_NIGHTS.map((night) => (
							<li key={night.name}>
								<a href={official(night.path)}>
									<span>
										<strong>{night.name}</strong>
										<small>
											{night.when}
											{night.note && `. ${night.note}`}
										</small>
									</span>
									<span className="price-list__price">{formatPrice(night.price)}</span>
								</a>
							</li>
						))}
					</ul>
					<SectionHeading>Opening schedule</SectionHeading>
					<Timetable />
				</div>
			</section>
		</>
	);
}
