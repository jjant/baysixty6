import { createContext, use, useSyncExternalStore } from "react";
import { type Basket, basketStore } from "../lib/basket.ts";

export const useBasket = (): Basket =>
	useSyncExternalStore(
		basketStore.subscribe,
		basketStore.getSnapshot,
		basketStore.getServerSnapshot,
	);

/** Lets any component open the basket dialog that lives at the top of the page. */
export const BasketDialogContext = createContext<() => void>(() => {});

export const useOpenBasket = (): (() => void) => use(BasketDialogContext);
