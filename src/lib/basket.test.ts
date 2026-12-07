import { describe, expect, it, vi } from "vitest";
import { basketCount, basketTotal, createBasketStore, lineTotal, parseBasket } from "./basket.ts";
import { pounds } from "./money.ts";
import { at } from "./time.ts";

const lesson = {
	slug: "group-skateboard-lesson-adult-beginners",
	date: "2026-12-07",
	start: at(18, 30),
	end: at(20),
	people: 2,
	guests: 0,
} as const;

function memoryStorage(initial: Record<string, string> = {}) {
	const data = new Map(Object.entries(initial));
	return {
		data,
		getItem: (key: string) => data.get(key) ?? null,
		setItem: (key: string, value: string) => void data.set(key, value),
	};
}

describe("parseBasket", () => {
	it("keeps valid lines and drops the rest", () => {
		const raw = JSON.stringify([
			{ id: "a", ...lesson },
			{ id: "b", ...lesson, slug: "not-a-session" },
			{ id: "c", ...lesson, people: 0 },
			{ id: "d", ...lesson, date: "2026-02-31" },
			"nonsense",
		]);
		expect(parseBasket(raw).map((line) => line.id)).toEqual(["a"]);
	});

	it("treats missing or broken storage as an empty basket", () => {
		expect(parseBasket(null)).toEqual([]);
		expect(parseBasket("{not json")).toEqual([]);
		expect(parseBasket('{"id":"a"}')).toEqual([]);
	});
});

describe("totals", () => {
	it("charges per person, and guests at their own rate", () => {
		expect(lineTotal({ id: "a", ...lesson })).toBe(pounds(44));
		const oneToOne = {
			id: "b",
			slug: "one-to-one-skateboard-lesson",
			date: "2026-12-08",
			start: at(13),
			end: at(14),
			people: 1,
			guests: 2,
		} as const;
		expect(lineTotal(oneToOne)).toBe(pounds(90));
		expect(basketTotal([{ id: "a", ...lesson }, oneToOne])).toBe(pounds(134));
		expect(basketCount([{ id: "a", ...lesson }, oneToOne])).toBe(5);
	});
});

describe("createBasketStore", () => {
	it("adds, removes and persists lines, telling subscribers each time", () => {
		const storage = memoryStorage();
		const store = createBasketStore(storage);
		const listener = vi.fn();
		const unsubscribe = store.subscribe(listener);

		store.add(lesson);
		const [line] = store.getSnapshot();
		expect(line).toMatchObject(lesson);
		expect(listener).toHaveBeenCalledTimes(1);

		// A second store reading the same storage sees the same basket.
		expect(createBasketStore(storage).getSnapshot()).toEqual(store.getSnapshot());

		store.remove(line?.id ?? "");
		expect(store.getSnapshot()).toEqual([]);
		expect(listener).toHaveBeenCalledTimes(2);

		unsubscribe();
		store.add(lesson);
		expect(listener).toHaveBeenCalledTimes(2);
	});

	it("returns the same snapshot until something changes", () => {
		const store = createBasketStore(memoryStorage());
		expect(store.getSnapshot()).toBe(store.getSnapshot());
	});

	it("still works when storage is unavailable or throws", () => {
		const blocked = createBasketStore({
			getItem: () => {
				throw new Error("denied");
			},
			setItem: () => {
				throw new Error("denied");
			},
		});
		blocked.add(lesson);
		expect(blocked.getSnapshot()).toHaveLength(1);

		const none = createBasketStore(null);
		none.add(lesson);
		none.clear();
		expect(none.getSnapshot()).toEqual([]);
	});
});
