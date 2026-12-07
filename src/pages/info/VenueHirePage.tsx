import { PageLayout } from "../../components/PageLayout.tsx";
import { official, PHONE } from "../../data/site.ts";
import { link } from "../../links.ts";

export function VenueHirePage() {
	return (
		<PageLayout
			id="venue-hire"
			lead="Whether it’s a birthday party, corporate day out or just right for your casting or shoot, the Skate Park is available for hire."
		>
			<h2>BAYSIXTY6 Venue Hire</h2>
			<p>
				Parties, presentations, demonstrations, castings, corporate days out, promo programme and
				advertising shoots.
			</p>

			<h2>Every booking is different</h2>
			<p>Specific days, number of hours and what you need us to provide all vary.</p>
			<p>We can help with:</p>
			<ul className="columns">
				<li>Instructors</li>
				<li>Equipment</li>
				<li>Catering</li>
				<li>Skaters</li>
			</ul>
			<p>and many other requirements.</p>

			<h2>Get in touch</h2>
			<p>
				Let us know what you have in mind! Call the park on <a href={PHONE.href}>{PHONE.label}</a>{" "}
				or email us from{" "}
				<a href={official("/find-us/venue-hire/")}>the venue hire page on baysixty6.com</a>.
			</p>
			<p>
				<a className="button" href={link("/product/private-party/")}>
					Exclusive Private Party
				</a>{" "}
				<a className="button button--light" href={link("/find-us/on-site/")}>
					See what’s On Site
				</a>
			</p>
		</PageLayout>
	);
}
