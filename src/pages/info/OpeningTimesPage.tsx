import { OpenStatus } from "../../components/OpenStatus.tsx";
import { PageLayout } from "../../components/PageLayout.tsx";
import { RegularNights } from "../../components/RegularNights.tsx";
import { Timetable } from "../../components/Timetable.tsx";
import { link } from "../../links.ts";
import { href } from "../../routes.ts";

export function OpeningTimesPage() {
	return (
		<PageLayout id="opening-times" lead="BAYSIXTY6 is open noon to 9pm, Monday to Sunday.">
			<p>
				<OpenStatus />
			</p>

			<h2>Session times</h2>
			<dl className="facts">
				<dt>Day Sessions</dt>
				<dd>Monday to Sunday, 2 hour blocks between 12pm and 6pm</dd>
				<dt>Evening Sessions</dt>
				<dd>Monday to Sunday, 6pm to 9pm or 10pm</dd>
				<dt>Early Sessions</dt>
				<dd>
					<a href={href({ name: "booking", slug: "beginners-only" })}>Beginners Only sessions</a>,
					Saturday and Sunday, 10am to 12pm
				</dd>
				<dt>Late Sessions</dt>
				<dd>
					Tuesday, Wednesday and Thursday to 10pm
					<br />
					First Friday of the month, <a href={link("/product/girls-night/")}>Girls Night</a> to 10pm
					<br />
					Second Friday of the month,{" "}
					<a href={link("/product/queer-transkaters-night/")}>Queer + Transkaters Night</a> to 10pm
					<br />
					Last Friday of the month, <a href={link("/product/old-man-nite/")}>Old Man Nite</a> to
					10pm
				</dd>
			</dl>
			<ul>
				<li>
					Our session times only ever change if we have a{" "}
					<a href={link("/find-us/venue-hire/")}>Private Event</a>.
				</li>
				<li>
					Our regular and one off <a href={link("/events/")}>Events</a> run within our session times
					unless otherwise stated.
				</li>
			</ul>

			<h2>Opening schedule</h2>
			<Timetable />
			<p className="fine-print">
				Skateboard Night is every Wednesday, 6pm to 10pm, skateboards only. On the first, second and
				last Friday of the month the Evening Session runs to 10pm.
			</p>

			<h2>Closed days</h2>
			<p>
				We are officially closed Christmas Eve, Christmas Day, Boxing Day and New Year’s Day. We are
				unable to open during Notting Hill Carnival, on the Sunday and Monday of the August Bank
				Holiday weekend. Otherwise it’s business as usual all other Bank Holidays!
			</p>

			<h2>Regular nights</h2>
			<RegularNights columns />

			<p>
				<a className="button" href={`${href({ name: "bookings" })}#skate-park`}>
					Book a session
				</a>{" "}
				<a className="button button--light" href={link("/find-us/prices/")}>
					Prices
				</a>
			</p>
		</PageLayout>
	);
}
