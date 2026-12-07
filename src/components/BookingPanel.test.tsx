import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { basketStore } from "../lib/basket.ts";
import { BookingPanel } from "./BookingPanel.tsx";

describe("BookingPanel", () => {
	beforeEach(() => {
		// Monday 7 December 2026, 10am in London.
		vi.useFakeTimers({ toFake: ["Date"] });
		vi.setSystemTime(new Date("2026-12-07T10:00:00Z"));
		basketStore.clear();
	});

	afterEach(() => {
		cleanup();
		vi.useRealTimers();
	});

	it("offers the coming Mondays for the adult beginners lesson", () => {
		render(<BookingPanel slug="group-skateboard-lesson-adult-beginners" />);
		const dates = screen.getAllByRole("radio").map((radio) => radio.getAttribute("value"));
		expect(dates).toEqual(["2026-12-07", "2026-12-14"]);
		expect(screen.getByText("6:30pm to 8pm")).toBeTruthy();
		expect(screen.getByText("Unbooked ‘at the door’ £25")).toBeTruthy();
	});

	it("totals the price per person and adds the booking to the basket", async () => {
		render(<BookingPanel slug="group-skateboard-lesson-adult-beginners" />);
		fireEvent.click(screen.getByRole("button", { name: "More: People" }));
		expect(screen.getByText("£44")).toBeTruthy();

		fireEvent.click(screen.getByRole("radio", { name: /14/ }));
		const form = screen.getByRole("button", { name: "Add to Basket" }).closest("form");
		if (!form) throw new Error("The booking form is missing");
		await act(async () => {
			fireEvent.submit(form);
		});

		expect(basketStore.getSnapshot()).toMatchObject([
			{ slug: "group-skateboard-lesson-adult-beginners", date: "2026-12-14", people: 2, guests: 0 },
		]);
		expect(screen.getByText(/^Added:/)).toBeTruthy();
	});

	it("sells guests, not extra people, on a one to one lesson", () => {
		render(<BookingPanel slug="one-to-one-skateboard-lesson" />);
		expect(screen.queryByRole("button", { name: "More: People" })).toBeNull();
		fireEvent.click(screen.getByRole("button", { name: "More: Guests" }));
		expect(screen.getByText("£70")).toBeTruthy();
	});
});
