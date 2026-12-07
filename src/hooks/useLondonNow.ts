import { useSyncExternalStore } from "react";
import { type LondonNow, londonNow, sameDate } from "../lib/time.ts";

let current: LondonNow | null = null;

/** Keeps the same object until the minute changes, as `useSyncExternalStore` requires. */
function read(): LondonNow {
	const next = londonNow(new Date());
	if (current === null || current.minutes !== next.minutes || !sameDate(current.date, next.date)) {
		current = next;
	}
	return current;
}

function subscribe(onChange: () => void): () => void {
	const timer = setInterval(onChange, 20_000);
	// Timers are throttled in background tabs; catch up as soon as the tab is back.
	document.addEventListener("visibilitychange", onChange);
	return () => {
		clearInterval(timer);
		document.removeEventListener("visibilitychange", onChange);
	};
}

const noClockYet = (): null => null;

/**
 * The current London date and time, to the minute. It is `null` in the prerendered
 * HTML and during hydration, because the build has no idea when the page will be read.
 */
export const useLondonNow = (): LondonNow | null =>
	useSyncExternalStore(subscribe, read, noClockYet);
