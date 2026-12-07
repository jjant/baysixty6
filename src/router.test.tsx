import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { navigate, Router, useRoute } from "./router.tsx";
import { href } from "./routes.ts";

const home = href({ name: "home" });
const bookings = href({ name: "bookings" });

function Probe() {
	const route = useRoute();
	return (
		<main>
			<h1>{route.name}</h1>
			<a href={bookings}>Bookings</a>
			<a href={`${bookings}#skate-park`}>Skate Park</a>
			<a href={bookings} target="_blank" rel="noreferrer">
				New tab
			</a>
			<a href="https://www.baysixty6.com/shop/">Shop</a>
			<h2 id="skate-park">Skate Park</h2>
		</main>
	);
}

/** Click, and report whether the router took the click away from the browser. */
function click(element: Element, init?: MouseEventInit): boolean {
	let intercepted = false;
	const afterRouter = (event: Event): void => {
		intercepted = event.defaultPrevented;
		// Keep the test DOM from trying to load the link.
		event.preventDefault();
	};
	window.addEventListener("click", afterRouter, { once: true });
	fireEvent.click(element, init);
	return intercepted;
}

const link = (name: string): HTMLElement => screen.getByRole("link", { name });
const page = (): string | null => screen.getByRole("heading", { level: 1 }).textContent;

beforeEach(() => {
	window.history.replaceState(null, "", home);
	render(
		<Router initialPath={home}>
			<Probe />
		</Router>,
	);
});

afterEach(cleanup);

describe("router", () => {
	it("renders the page for the current address", () => {
		expect(page()).toBe("home");
	});

	it("swaps pages in place when an in-site link is clicked", () => {
		expect(click(link("Bookings"))).toBe(true);
		expect(window.location.pathname).toBe(bookings);
		expect(page()).toBe("bookings");
	});

	it("moves focus to the new page's heading", () => {
		click(link("Bookings"));
		expect(document.activeElement).toBe(screen.getByRole("heading", { level: 1 }));
	});

	it("follows a link to a section of another page and focuses that section", () => {
		expect(click(link("Skate Park"))).toBe(true);
		expect(window.location.pathname).toBe(bookings);
		expect(window.location.hash).toBe("#skate-park");
		expect(document.activeElement).toBe(screen.getByRole("heading", { level: 2 }));
	});

	it("leaves jumps within the current page to the browser", () => {
		click(link("Bookings"));
		expect(click(link("Skate Park"))).toBe(false);
	});

	it("leaves modified clicks, new tabs and other sites alone", () => {
		expect(click(link("Bookings"), { ctrlKey: true })).toBe(false);
		expect(click(link("Bookings"), { metaKey: true })).toBe(false);
		expect(click(link("Bookings"), { button: 1 })).toBe(false);
		expect(click(link("New tab"))).toBe(false);
		expect(click(link("Shop"))).toBe(false);
		expect(page()).toBe("home");
	});

	it("follows back and forward", () => {
		click(link("Bookings"));
		act(() => {
			window.history.replaceState(null, "", home);
			window.dispatchEvent(new PopStateEvent("popstate"));
		});
		expect(page()).toBe("home");
	});

	it("shows the not found page for an unknown in-site address", () => {
		act(() => navigate(`${home}no-such-page/`));
		expect(page()).toBe("notFound");
	});

	it("does not add a history entry when asked for the page already on screen", () => {
		const before = window.history.length;
		act(() => navigate(home));
		expect(window.history.length).toBe(before);
	});
});
