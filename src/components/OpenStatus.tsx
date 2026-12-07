import { useLondonNow } from "../hooks/useLondonNow.ts";
import { openStatus } from "../lib/schedule.ts";
import { addDays, formatDate, formatTime, type LondonNow } from "../lib/time.ts";

function describe(now: LondonNow): { open: boolean; text: string } {
	const status = openStatus(now);
	if (status.state === "open") {
		return { open: true, text: `Open now until ${formatTime(status.closes)}` };
	}
	const day =
		status.inDays === 0
			? "today"
			: status.inDays === 1
				? "tomorrow"
				: formatDate(addDays(now.date, status.inDays), "weekday");
	return { open: false, text: `Closed. Opens ${day} at ${formatTime(status.opens)}` };
}

/** "Open now until 9pm", worked out in the visitor's browser from London time. */
export function OpenStatus() {
	const now = useLondonNow();
	// Nothing useful can be prerendered here; keep the space so the bar does not jump.
	if (now === null) return <span className="open-status" />;
	const { open, text } = describe(now);
	return (
		<span className={open ? "open-status open-status--open" : "open-status"}>
			<span className="open-status__dot" aria-hidden="true" />
			{text}
		</span>
	);
}
