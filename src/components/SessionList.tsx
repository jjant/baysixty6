import { type BookingSlug, bookable, CATEGORY_LABEL } from "../data/bookings.ts";
import { useLondonNow } from "../hooks/useLondonNow.ts";
import { type Occurrence, occurrenceKey, sampleAvailability, upcoming } from "../lib/schedule.ts";
import { type CalendarDate, daysBetween, formatDate, formatRange, isoDate } from "../lib/time.ts";
import { href } from "../routes.ts";

/** One to one lessons are booked by appointment, so they would only flood this list. */
const LISTED: readonly BookingSlug[] = [
	"day-session",
	"evening-session",
	"beginners-only",
	"after-school-club",
	"day-pass",
	"day-evening-pass",
	"group-skateboard-lesson-adult-beginners",
];

function groupByDay(occurrences: readonly Occurrence[]): [CalendarDate, Occurrence[]][] {
	const days = new Map<string, [CalendarDate, Occurrence[]]>();
	for (const occurrence of occurrences) {
		const key = isoDate(occurrence.date);
		const day = days.get(key) ?? [occurrence.date, []];
		day[1].push(occurrence);
		days.set(key, day);
	}
	return [...days.values()];
}

function Row({ occurrence }: { occurrence: Occurrence }) {
	const item = bookable(occurrence.slug);
	const left = sampleAvailability(occurrence);
	return (
		<li className="session" style={{ "--session-colour": item.colour }}>
			<span className="session__time">{formatRange(occurrence.start, occurrence.end)}</span>
			<span className="session__name">
				<a href={href({ name: "booking", slug: occurrence.slug })}>{item.title}</a>
				<small>{CATEGORY_LABEL[item.category]}</small>
			</span>
			<span className={left <= 5 ? "session__left session__left--low" : "session__left"}>
				{left} available
			</span>
			<a className="button button--small" href={href({ name: "booking", slug: occurrence.slug })}>
				Book<span className="visually-hidden"> {item.title}</span>
			</a>
		</li>
	);
}

/** "Next 24 hours": what can be booked from now until this time tomorrow. */
export function SessionList() {
	const now = useLondonNow();

	if (now === null) {
		// Prerendered HTML cannot know the time. Hold the space until the browser fills it in.
		return (
			<div className="sessions sessions--pending">
				<p>
					Session times for today and tomorrow load here.{" "}
					<a href={href({ name: "bookings" })}>See all sessions</a>.
				</p>
			</div>
		);
	}

	const days = groupByDay(upcoming(now, LISTED));
	if (days.length === 0) {
		return (
			<div className="sessions">
				<p>
					Nothing to book in the next 24 hours.{" "}
					<a href={href({ name: "bookings" })}>See the days ahead</a>.
				</p>
			</div>
		);
	}

	return (
		<div className="sessions">
			{days.map(([date, occurrences]) => {
				const offset = daysBetween(now.date, date);
				return (
					<section key={isoDate(date)} className="sessions__day">
						<h3>
							{offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : formatDate(date, "weekday")}
							<small>{formatDate(date, "full")}</small>
						</h3>
						<ul>
							{occurrences.map((occurrence) => (
								<Row key={occurrenceKey(occurrence)} occurrence={occurrence} />
							))}
						</ul>
					</section>
				);
			})}
		</div>
	);
}
