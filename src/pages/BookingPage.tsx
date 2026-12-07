import { BookingPanel } from "../components/BookingPanel.tsx";
import { Breadcrumb, type BreadcrumbItem } from "../components/Breadcrumb.tsx";
import { JsonLd } from "../components/JsonLd.tsx";
import { Picture } from "../components/Picture.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";
import { absoluteUrl } from "../config.ts";
import {
	BOOKING_SLUGS,
	type BookingSlug,
	bookable,
	CATEGORY_LABEL,
	officialUrl,
} from "../data/bookings.ts";
import { photos } from "../data/photos.ts";
import { formatPrice } from "../lib/money.ts";
import { bookingSchema } from "../lib/structured-data.ts";
import { href } from "../routes.ts";

function trail(slug: BookingSlug): BreadcrumbItem[] {
	const item = bookable(slug);
	const bookings = href({ name: "bookings" });
	return [
		{ label: "Bookings", href: bookings },
		{ label: CATEGORY_LABEL[item.category], href: `${bookings}#${item.category}` },
		{ label: item.group },
		{ label: item.title },
	];
}

export function BookingCard({ slug }: { slug: BookingSlug }) {
	const item = bookable(slug);
	return (
		<a
			className="booking-card"
			href={href({ name: "booking", slug })}
			style={{ "--session-colour": item.colour }}
		>
			<span className="booking-card__group">{item.group}</span>
			<strong>{item.title}</strong>
			<span>{item.when}</span>
			<span className="booking-card__price">
				{item.priceIsFrom && "From "}
				{formatPrice(item.price)}
			</span>
		</a>
	);
}

function Related({ slug }: { slug: BookingSlug }) {
	const { category } = bookable(slug);
	const sameCategory = BOOKING_SLUGS.filter(
		(other) => other !== slug && bookable(other).category === category,
	);
	const others = BOOKING_SLUGS.filter(
		(other) => other !== slug && bookable(other).category !== category,
	);
	const related = [...sameCategory, ...others].slice(0, 4);
	return (
		<section className="container band">
			<SectionHeading action={{ label: "All bookings", href: href({ name: "bookings" }) }}>
				Related bookings
			</SectionHeading>
			<div className="booking-cards">
				{related.map((other) => (
					<BookingCard key={other} slug={other} />
				))}
			</div>
		</section>
	);
}

export function BookingPage({ slug }: { slug: BookingSlug }) {
	const item = bookable(slug);
	const photo = photos[item.photo];
	const page = {
		url: absoluteUrl(href({ name: "booking", slug })),
		image: absoluteUrl(photo.share),
	};
	return (
		<>
			<JsonLd schema={bookingSchema(slug, page)} />
			<div className="container booking">
				<Breadcrumb trail={trail(slug)} />
				<header className="booking__head">
					<h1>{item.title}</h1>
					<p className="lead">{item.summary}</p>
				</header>
				<div className="booking__layout">
					<article className="booking__main">
						<Picture
							photo={photo}
							sizes="(min-width: 900px) 60vw, 100vw"
							priority
							className="booking__image"
						/>
						<div className="booking__details">
							{item.details.map((detail) => (
								<section key={detail.heading}>
									<h2>{detail.heading}</h2>
									<ul>
										{detail.items.map((line) => (
											<li key={line}>{line}</li>
										))}
									</ul>
								</section>
							))}
						</div>
						{item.notes.map((note) => (
							<p key={note} className="booking__note">
								{note}
							</p>
						))}
						<p className="fine-print">
							Times and prices are the ones published on baysixty6.com.{" "}
							<a href={officialUrl(slug)}>See this booking on the official site</a>.
						</p>
					</article>
					<aside className="booking__aside" aria-label="Book">
						<BookingPanel slug={slug} />
					</aside>
				</div>
			</div>
			<Related slug={slug} />
		</>
	);
}
