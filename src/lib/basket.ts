import { type BookingSlug, bookable, isBookingSlug } from "../data/bookings.ts";
import type { Pence } from "./money.ts";
import { type Minutes, parseIsoDate } from "./time.ts";

/**
 * A basket that lives in this browser only. It exists so the booking flow can be
 * clicked through end to end; a real build would hand these lines to the shop's cart.
 */
export interface BasketLine {
	readonly id: string;
	readonly slug: BookingSlug;
	/** ISO calendar date, e.g. `2026-12-07`. */
	readonly date: string;
	readonly start: Minutes;
	readonly end: Minutes;
	readonly people: number;
	readonly guests: number;
}

export type Basket = readonly BasketLine[];

const STORAGE_KEY = "baysixty6.prototype.basket";
const EMPTY: Basket = Object.freeze([]);
export const MAX_PEOPLE = 10;

export function lineTotal(line: BasketLine): Pence {
	const item = bookable(line.slug);
	return item.price * line.people + (item.guests?.price ?? 0) * line.guests;
}

export const basketTotal = (basket: Basket): Pence =>
	basket.reduce((sum, line) => sum + lineTotal(line), 0);

export const basketCount = (basket: Basket): number =>
	basket.reduce((sum, line) => sum + line.people + line.guests, 0);

const isCount = (value: unknown, min: number, max: number): value is number =>
	typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;

/** Stored data is untrusted: it may be stale, edited by hand or written by an older build. */
function isBasketLine(value: unknown): value is BasketLine {
	if (typeof value !== "object" || value === null) return false;
	const line = value as Record<string, unknown>;
	return (
		typeof line["id"] === "string" &&
		typeof line["slug"] === "string" &&
		isBookingSlug(line["slug"]) &&
		typeof line["date"] === "string" &&
		parseIsoDate(line["date"]) !== null &&
		isCount(line["start"], 0, 24 * 60) &&
		isCount(line["end"], 0, 24 * 60) &&
		isCount(line["people"], 1, MAX_PEOPLE) &&
		isCount(line["guests"], 0, MAX_PEOPLE)
	);
}

export function parseBasket(raw: string | null): Basket {
	if (raw === null) return EMPTY;
	try {
		const parsed: unknown = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.filter(isBasketLine) : EMPTY;
	} catch {
		return EMPTY;
	}
}

type Listener = () => void;

export interface BasketStore {
	readonly subscribe: (listener: Listener) => () => void;
	readonly getSnapshot: () => Basket;
	readonly getServerSnapshot: () => Basket;
	readonly add: (line: Omit<BasketLine, "id">) => void;
	readonly remove: (id: string) => void;
	readonly clear: () => void;
}

/** `storage` is injected so the store can be tested, and so it degrades when storage is blocked. */
export function createBasketStore(
	storage: Pick<Storage, "getItem" | "setItem"> | null,
): BasketStore {
	const listeners = new Set<Listener>();
	let basket: Basket | null = null;

	const read = (): Basket => {
		if (basket === null) {
			try {
				basket = parseBasket(storage?.getItem(STORAGE_KEY) ?? null);
			} catch {
				basket = EMPTY;
			}
		}
		return basket;
	};

	const write = (next: Basket): void => {
		basket = next;
		try {
			storage?.setItem(STORAGE_KEY, JSON.stringify(next));
		} catch {
			// Private mode or a full quota: the basket still works for this page view.
		}
		for (const listener of listeners) listener();
	};

	const onStorage = (event: StorageEvent): void => {
		if (event.key !== STORAGE_KEY) return;
		basket = parseBasket(event.newValue);
		for (const listener of listeners) listener();
	};

	return {
		subscribe(listener) {
			listeners.add(listener);
			if (listeners.size === 1) globalThis.addEventListener?.("storage", onStorage);
			return () => {
				listeners.delete(listener);
				if (listeners.size === 0) globalThis.removeEventListener?.("storage", onStorage);
			};
		},
		getSnapshot: read,
		getServerSnapshot: () => EMPTY,
		add(line) {
			write([...read(), { ...line, id: crypto.randomUUID() }]);
		},
		remove(id) {
			write(read().filter((line) => line.id !== id));
		},
		clear() {
			write(EMPTY);
		},
	};
}

function browserStorage(): Storage | null {
	try {
		return globalThis.localStorage ?? null;
	} catch {
		// Reading the property itself throws when storage is disabled.
		return null;
	}
}

export const basketStore = createBasketStore(browserStorage());
