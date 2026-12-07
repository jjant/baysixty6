import { type BookingSlug, bookable } from "../data/bookings.ts";
import { formatRange, WEEKDAYS, type Weekday } from "../lib/time.ts";
import { href } from "../routes.ts";

const ROWS: readonly BookingSlug[] = [
	"beginners-only",
	"day-session",
	"after-school-club",
	"evening-session",
];

const DAY_LABEL = {
	mon: "Mon",
	tue: "Tue",
	wed: "Wed",
	thu: "Thu",
	fri: "Fri",
	sat: "Sat",
	sun: "Sun",
} as const satisfies Record<Weekday, string>;

/** First start to last end on that weekday, or `null` when it does not run. */
function hours(slug: BookingSlug, weekday: Weekday): string | null {
	const slots = bookable(slug).slots.filter((slot) => slot.days.includes(weekday));
	if (slots.length === 0) return null;
	const start = Math.min(...slots.map((slot) => slot.start));
	const end = Math.max(...slots.map((slot) => slot.end));
	return formatRange(start, end);
}

/** The weekly opening schedule, built from the same data that drives the booking pages. */
export function Timetable() {
	return (
		// biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be reachable by keyboard
		<section className="timetable" aria-label="Opening schedule" tabIndex={0}>
			<table>
				<thead>
					<tr>
						<td />
						{WEEKDAYS.map((weekday) => (
							<th key={weekday} scope="col">
								{DAY_LABEL[weekday]}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{ROWS.map((slug) => {
						const item = bookable(slug);
						return (
							<tr key={slug} style={{ "--session-colour": item.colour }}>
								<th scope="row">
									<a href={href({ name: "booking", slug })}>{item.title}</a>
									{item.termTimeOnly && <small>Term time only</small>}
								</th>
								{WEEKDAYS.map((weekday) => {
									const range = hours(slug, weekday);
									return range === null ? (
										<td key={weekday} className="timetable__off" />
									) : (
										<td key={weekday} className="timetable__on">
											{range}
										</td>
									);
								})}
							</tr>
						);
					})}
				</tbody>
			</table>
		</section>
	);
}
