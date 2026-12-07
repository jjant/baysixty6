import { DIRECTIONS_URL, ParkAddress, ParkMap, Transport } from "../../components/Location.tsx";
import { OpenStatus } from "../../components/OpenStatus.tsx";
import { PageLayout } from "../../components/PageLayout.tsx";
import { PHONE } from "../../data/site.ts";
import { link } from "../../links.ts";

export function FindUsPage() {
	return (
		<PageLayout id="find-us" lead="Bay 66, Acklam Road, North Kensington, London W10 5YU">
			<div className="find-us find-us--page">
				<div>
					<ParkAddress />
					<Transport />
					<p>
						Call the park on <a href={PHONE.href}>{PHONE.label}</a>.
					</p>
					<a className="button" href={DIRECTIONS_URL}>
						Get directions
					</a>
				</div>
				<ParkMap />
			</div>

			<h2>Opening Times</h2>
			<p>
				<OpenStatus />
			</p>
			<p>
				BAYSIXTY6 is open noon to 9pm, Monday to Sunday, with late sessions to 10pm on Tuesday,
				Wednesday and Thursday. <a href={link("/find-us/opening-times/")}>See all session times</a>.
			</p>

			<h2>Before you come</h2>
			<ul>
				<li>
					All users of the park must be registered members.{" "}
					<a href={link("/membership-registration/")}>Register to use the park</a>, it’s free.
				</li>
				<li>
					No equipment of your own? <a href={link("/find-us/equipment-hire/")}>Hire it</a> when you
					arrive.
				</li>
				<li>
					Read our <a href={link("/find-us/rules/")}>Rules</a>, and see what’s{" "}
					<a href={link("/find-us/on-site/")}>On Site</a>.
				</li>
			</ul>
		</PageLayout>
	);
}
