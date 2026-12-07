import { LessonList } from "../../components/LessonList.tsx";
import { PageLayout } from "../../components/PageLayout.tsx";
import { Picture } from "../../components/Picture.tsx";
import { bookable } from "../../data/bookings.ts";
import { photos } from "../../data/photos.ts";
import { formatPrice } from "../../lib/money.ts";
import { link } from "../../links.ts";
import { href } from "../../routes.ts";

const beginners = bookable("beginners-only");
const oneToOne = bookable("one-to-one-skateboard-lesson");

export function SkateAcademyPage() {
	return (
		<PageLayout
			id="skate-academy"
			lead="Unrivalled instruction. Learn to skateboard with the most experienced skateboard instructors in the UK."
		>
			<Picture
				photo={photos.ledges}
				sizes="(min-width: 900px) 60vw, 100vw"
				priority
				className="page__image"
			/>
			<p>
				BAYSIXTY6 Skate Academy has over 20 years of experience providing skateboard lessons and
				teaching programmes, nurturing talent from Beginner to Professional level.
			</p>
			<p>
				<a className="button" href={`${href({ name: "bookings" })}#skate-academy`}>
					Book a lesson
				</a>{" "}
				<a className="button button--light" href={link("/meet-our-instructors/")}>
					Meet our instructors
				</a>
			</p>

			<h2 id="beginners">Beginners</h2>
			<h3>Beginners Only Sessions</h3>
			<p>
				Keeping it safe for first timers and those finding their feet, these two hour sessions are
				not open to more experienced skaters.
			</p>
			<dl className="facts">
				<dt>When</dt>
				<dd>Saturdays and Sundays, 10am to 12pm</dd>
				<dt>Entry</dt>
				<dd>{formatPrice(beginners.price)}</dd>
			</dl>
			<p>
				<a href={href({ name: "booking", slug: "beginners-only" })}>
					Book a Beginners Only session
				</a>
			</p>

			<h3>Group Lessons</h3>
			<p>
				Join in! There are Group Skateboard Lessons for beginners in every Beginners Only session,
				from 10:30am to 12pm, with registration and kit from 10am.{" "}
				<a href={link("/product/group-skateboard-lesson-beginners-only/")}>
					Book a Group Skateboard Lesson – Beginners Only
				</a>
				, and don’t forget to add Beginners Only session entry to your basket.
			</p>
			<p>
				Adults who are starting out have their own class on Monday evenings:{" "}
				<a href={href({ name: "booking", slug: "group-skateboard-lesson-adult-beginners" })}>
					Group Skateboard Lesson – Adult Beginners
				</a>
				.
			</p>

			<h3>Induction</h3>
			<p>
				New to BAYSIXTY6, new to skateboarding or a skater needing more experience? Then our
				induction is perfect for you. Our staff will show you how to use the park properly and
				safely, teaching you lines, orientation, etiquette and which way to look!
			</p>
			<p>
				Induction is complimentary. No need to book, just let us know on arrival, and make sure to
				read our <a href={link("/find-us/rules/")}>Rules</a>.
			</p>

			<h2 id="one-to-one">One to One</h2>
			<p>We offer unparalleled One to One instruction.</p>
			<dl className="facts">
				<dt>Price</dt>
				<dd>
					{oneToOne.priceIsFrom && "From "}
					{formatPrice(oneToOne.price)} per hour
				</dd>
				<dt>When</dt>
				<dd>One hour slots, 7 days a week</dd>
				{oneToOne.guests && (
					<>
						<dt>Guests</dt>
						<dd>
							Include up to {oneToOne.guests.max} extra people for an additional{" "}
							{formatPrice(oneToOne.guests.price)} each
						</dd>
					</>
				)}
			</dl>
			<p>
				Whether it’s one or five, we’ll include complimentary entry for the remainder of the
				session.
			</p>
			<p>
				<a
					className="button"
					href={href({ name: "booking", slug: "one-to-one-skateboard-lesson" })}
				>
					Book a One to One lesson
				</a>
			</p>

			<h3>Private Group Lessons</h3>
			<p>
				Thinking of more guests? We cater for Private Groups of any number, adding additional
				instructors according to group size.{" "}
				<a href={link("/find-us/venue-hire/")}>Want to hire the Skate Park exclusively?</a>
			</p>

			<h2 id="skate-camp">Skate Camp</h2>
			<p>Unrivalled instruction for Beginners and Intermediates.</p>
			<p>
				Skate Camp runs between 10am and 4pm, Monday to Friday, in each school holiday. Each Camp is
				run by our head instructor and his support team of instructors, marshals and park staff.
			</p>
			<p>
				Whether a Beginner or Intermediate, expect plenty of skating, instruction to help you
				advance, tips and giveaways, plus visits to neighbouring skate parks. Thanks to our unique
				roof, Skate Camp runs at BAYSIXTY6 in all weathers.
			</p>
			<p>Make sure to bring plenty of water and a packed lunch.</p>
			<p>
				<a href={link("/product/skate-camp-day-pass/")}>Book a Skate Camp Day Pass</a>
			</p>

			<h2 id="lessons">Lessons and prices</h2>
			<LessonList />

			<h2>Equipment Hire</h2>
			<p>
				Skateboards, helmets, elbow and knee pads are all available to{" "}
				<a href={link("/find-us/equipment-hire/")}>hire</a> or <a href={link("/shop/")}>buy</a>, in
				association with the No 1 protection provider, Pro-Tec.
			</p>
		</PageLayout>
	);
}
