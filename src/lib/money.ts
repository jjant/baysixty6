/** Prices are whole pence so sums never pick up floating point dust. */
export type Pence = number;

export const pounds = (amount: number): Pence => Math.round(amount * 100);

const whole = new Intl.NumberFormat("en-GB", {
	style: "currency",
	currency: "GBP",
	maximumFractionDigits: 0,
});
const exact = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

/** `£8`, `£8.50`, `Free`. */
export function formatPrice(pence: Pence): string {
	if (pence === 0) return "Free";
	return pence % 100 === 0 ? whole.format(pence / 100) : exact.format(pence / 100);
}
