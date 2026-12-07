import { JsonLd } from "../components/JsonLd.tsx";
import { MapEmbed } from "../components/MapEmbed.tsx";
import { OpenStatus } from "../components/OpenStatus.tsx";
import { Picture } from "../components/Picture.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";
import { SessionList } from "../components/SessionList.tsx";
import { Timetable } from "../components/Timetable.tsx";
import { absoluteUrl } from "../config.ts";
import { type BookingSlug, bookable } from "../data/bookings.ts";
import { photos } from "../data/photos.ts";
import {
	ACCOUNT_LINKS,
	ADDRESS,
	ADDRESS_LINES,
	INSTAGRAM,
	NEW_IN_SHOP,
	official,
	PROMOS,
	REGULAR_NIGHTS,
	SHOP_CATEGORIES,
	TRANSPORT,
} from "../data/site.ts";
import { formatPrice } from "../lib/money.ts";
import { parkSchema, siteSchema } from "../lib/structured-data.ts";
import { href, pageMeta, SITE_NAME } from "../routes.ts";

const page = {
	url: absoluteUrl(href({ name: "home" })),
	image: absoluteUrl(photos.daylight.share),
};

function Hero() {
	return (
		<section className="hero" aria-labelledby="hero-title">
			<Picture photo={photos.daylight} sizes="100vw" priority className="hero__image" />
			<div className="container hero__caption">
				<h1 id="hero-title">BAYSIXTY6 Skate Park – London</h1>
				<p>
					Welcome to BAYSIXTY6 Skate Park, Academy &amp; Skate Shop
					<br />
					Open 7 days a week
				</p>
				<div className="hero__actions">
					<a className="button" href={ACCOUNT_LINKS.join}>
						Join Now
					</a>
					<a className="button button--light" href={ACCOUNT_LINKS.signIn}>
						Sign In
					</a>
				</div>
			</div>
		</section>
	);
}

function Promos() {
	return (
		<section className="promos" aria-label="News">
			<ul className="container promos__list">
				{PROMOS.map((promo) => (
					<li key={promo.title}>
						<a href={promo.href}>
							<strong>{promo.title}</strong>
							<span>{promo.text}</span>
							<em>{promo.action}</em>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}

function BookAndJoin() {
	return (
		<section className="container band book-join">
			<div className="book-join__sessions">
				<SectionHeading
					id="next-24-hours"
					action={{ label: "More dates", href: href({ name: "bookings" }) }}
				>
					Next 24 hours – Book Now – Save Time at the Door
				</SectionHeading>
				<SessionList />
				<p className="book-join__more">
					<a href={href({ name: "bookings" })}>More dates</a>: 9 days and our monthly events
					available now.
				</p>
			</div>
			<aside className="book-join__side">
				<div className="callout">
					<h2>It’s free to join</h2>
					<p>All users of the park must be registered members.</p>
					<ul>
						<li>Get access to BAYSIXTY6 Skate Park booking &amp; entry</li>
						<li>
							Be first to find out about our special events, receive offers, discounts and more
						</li>
					</ul>
					<a className="button" href={ACCOUNT_LINKS.join}>
						Become a BAYSIXTY6 Member
					</a>
				</div>
				<div className="hours-card">
					<h2>Opening Times</h2>
					<p className="hours-card__status">
						<OpenStatus />
					</p>
					<p>
						BAYSIXTY6 is open <strong>noon to 9pm, seven days a week</strong>.
					</p>
					<p>
						Late sessions until 10pm Tue, Wed, Thu, Girls Night, Queer &amp; Transkaters Night and
						Old Man Nite Fridays.
					</p>
					<p>
						Early sessions Sat &amp; Sun from 10am to 12pm are for{" "}
						<a href={href({ name: "booking", slug: "beginners-only" })}>Beginners only</a>.
					</p>
					<p>Open most Bank Holidays.</p>
				</div>
			</aside>
		</section>
	);
}

function Doors() {
	return (
		<section className="container band doors" aria-label="Skate Park, Skate Academy and Skate Shop">
			<a className="door" href={`${href({ name: "bookings" })}#skate-park`}>
				<Picture
					photo={photos.wide}
					sizes="(min-width: 800px) 33vw, 100vw"
					className="door__image"
				/>
				<span className="door__body">
					<strong>Skate Park</strong>
					<span>Day and evening sessions, passes and After School Club</span>
					<em>Book a session</em>
				</span>
			</a>
			<a className="door" href={`${href({ name: "bookings" })}#skate-academy`}>
				<Picture
					photo={photos.ledges}
					sizes="(min-width: 800px) 33vw, 100vw"
					className="door__image"
				/>
				<span className="door__body">
					<strong>Skate Academy</strong>
					<span>Unrivalled instruction for beginners, intermediates &amp; advanced</span>
					<em>Book a lesson</em>
				</span>
			</a>
			<div className="door door--shop">
				<span className="door__body">
					<strong>Skate Shop</strong>
					<span>Free UK delivery over £85</span>
				</span>
				<ul>
					{SHOP_CATEGORIES.map((category) => (
						<li key={category.label}>
							<a href={category.href}>{category.label}</a>
						</li>
					))}
				</ul>
				<a className="button button--light" href={official("/shop/")}>
					All Skate Shop
				</a>
			</div>
		</section>
	);
}

const LESSONS: readonly {
	readonly name: string;
	readonly price: string;
	readonly href: string;
	readonly detail: string;
}[] = [
	lesson("one-to-one-skateboard-lesson"),
	{
		name: "One to One Inline Lesson",
		price: "From £50",
		href: official("/product/one-to-one-inline-lesson/"),
		detail: "One hour with one instructor",
	},
	{
		name: "10 for 9 One to One Skateboard Lessons",
		price: "£450 – £900",
		href: official("/product/10-for-9-one-to-one-skateboard-lessons/"),
		detail: "Ten lessons for the price of nine",
	},
	lesson("group-skateboard-lesson-adult-beginners"),
	{
		name: "Skate Camp Day Pass",
		price: "£50",
		href: official("/product/skate-camp-day-pass/"),
		detail: "Christmas camp: 17–18 and 21–23 December",
	},
	{
		name: "Free Girls Skateboard Session",
		price: "Free",
		href: official("/product/free-girls-skateboard-session/"),
		detail: "Girls Night, first Friday of the month",
	},
];

function lesson(slug: BookingSlug) {
	const item = bookable(slug);
	return {
		name: item.title,
		price: `${item.priceIsFrom ? "From " : ""}${formatPrice(item.price)}`,
		href: href({ name: "booking", slug }),
		detail: item.when,
	};
}

function LearnToSkate() {
	return (
		<section className="band band--alt">
			<div className="container learn">
				<div className="learn__intro">
					<SectionHeading>Learn to Skate</SectionHeading>
					<p className="lead">
						Unrivalled instruction for beginners, intermediates &amp; advanced.
					</p>
					<p>Book a One to One, add guests, or drop in on a Group Lesson or Camp.</p>
					<a className="button" href={`${href({ name: "bookings" })}#skate-academy`}>
						Book a lesson now
					</a>
				</div>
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
			</div>
		</section>
	);
}

function Shop() {
	return (
		<section className="container band">
			<SectionHeading action={{ label: "All Skate Shop", href: official("/shop/") }}>
				New in the Shop – Free UK Delivery over £85
			</SectionHeading>
			<ul className="shop-list">
				{NEW_IN_SHOP.map((product) => (
					<li key={product.path}>
						<a href={official(product.path)}>
							<span>{product.name}</span>
							<span className="shop-list__price">{formatPrice(product.price)}</span>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}

function OpeningTimes() {
	return (
		<section className="band band--alt">
			<div className="container">
				<SectionHeading
					action={{ label: "Opening Times", href: official("/find-us/opening-times/") }}
				>
					Opening schedule
				</SectionHeading>
				<Timetable />
				<div className="nights">
					<Picture
						photo={photos.night}
						sizes="(min-width: 800px) 40vw, 100vw"
						className="nights__image"
					/>
					<div>
						<h3>Regular nights</h3>
						<ul className="price-list price-list--plain">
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
						<p className="fine-print">
							Closed Christmas Eve, Christmas Day, Boxing Day and New Year’s Day. Session times only
							change for private events.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function FindUs() {
	const { latitude, longitude } = ADDRESS;
	const box = [longitude - 0.008, latitude - 0.0035, longitude + 0.008, latitude + 0.0035].join(
		",",
	);
	return (
		<section className="container band find-us">
			<div>
				<SectionHeading action={{ label: "Find Us", href: official("/find-us/") }}>
					Find Us
				</SectionHeading>
				<address>
					<strong>{ADDRESS.name}</strong>
					{ADDRESS_LINES.map((line) => (
						<span key={line}>{line}</span>
					))}
				</address>
				<dl className="transport">
					<dt>Tube</dt>
					<dd>
						{TRANSPORT.tube.lines.map((line) => (
							<span
								key={line.name}
								className="tube-line"
								style={{ "--line-colour": line.colour, "--line-ink": line.ink }}
							>
								{line.name}
							</span>
						))}
						<span>{TRANSPORT.tube.stations.join(" · ")}</span>
					</dd>
					<dt>Bus</dt>
					<dd>{TRANSPORT.bus.join(", ")}</dd>
				</dl>
				<a
					className="button button--light"
					href={`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`}
				>
					Get directions
				</a>
			</div>
			<MapEmbed
				title="Map showing BAYSIXTY6 Skate Park on Acklam Road"
				src={`https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${latitude},${longitude}`}
			/>
		</section>
	);
}

function About() {
	return (
		<section className="band band--alt">
			<div className="container about">
				<div>
					<SectionHeading action={{ label: "About Us", href: official("/about/") }}>
						About
					</SectionHeading>
					<p>
						Since 1996 when plans were first drawn up for a Skate Park to improve use of derelict
						land on Bay 66 &amp; 65 underneath the Westway, the A40, in London’s North Kensington,
						the operators have worked with the local community to provide and deliver improving
						services and facilities promoting and furthering Skateboarding as an urban sport.
					</p>
					<p>
						BAYSIXTY6 operates as a not-for-profit and is applying for charity registration. Our
						goals are to develop further our subsidies and{" "}
						<a href={official("/skate-academy/")}>teaching programmes</a>, maintain and develop our
						public/private partnerships, continue to provide children, youth and people of all ages
						and backgrounds top class sporting and recreational facilities where they can mix and
						socialise in a safe, supervised environment.
					</p>
					<a href={official("/charity/")}>Read more</a>
				</div>
				<div className="about__instagram">
					<h3>@baysixty6_skatepark</h3>
					<p>
						Proudly supporting skateboarding all year round from the heart of West London since
						1997.
					</p>
					<a className="button button--light" href={INSTAGRAM}>
						Follow on Instagram
					</a>
				</div>
			</div>
		</section>
	);
}

export function HomePage() {
	return (
		<>
			<JsonLd schema={siteSchema(page.url, SITE_NAME)} />
			<JsonLd schema={parkSchema(page, pageMeta({ name: "home" }).description)} />
			<Hero />
			<Promos />
			<BookAndJoin />
			<Doors />
			<LearnToSkate />
			<Shop />
			<OpeningTimes />
			<FindUs />
			<About />
		</>
	);
}
