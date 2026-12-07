import { bookable, officialUrl } from "../data/bookings.ts";
import { useBasket } from "../hooks/useBasket.ts";
import { type BasketLine, basketStore, basketTotal, lineTotal } from "../lib/basket.ts";
import { formatPrice } from "../lib/money.ts";
import { formatDate, formatRange, parseIsoDate } from "../lib/time.ts";
import { Icon } from "./Icon.tsx";

function people(line: BasketLine): string {
	const main = line.people === 1 ? "1 person" : `${line.people} people`;
	if (line.guests === 0) return main;
	return `${main} + ${line.guests} ${line.guests === 1 ? "guest" : "guests"}`;
}

function Line({ line }: { line: BasketLine }) {
	const item = bookable(line.slug);
	const date = parseIsoDate(line.date);
	return (
		<li className="basket__line">
			<div>
				<p className="basket__title">{item.title}</p>
				<p className="basket__meta">
					{date && `${formatDate(date, "full")}, `}
					{formatRange(line.start, line.end)}
					<br />
					{people(line)}
				</p>
				<a className="basket__official" href={officialUrl(line.slug)}>
					Book this on baysixty6.com
				</a>
			</div>
			<div className="basket__side">
				<span className="basket__price">{formatPrice(lineTotal(line))}</span>
				<button type="button" className="link-button" onClick={() => basketStore.remove(line.id)}>
					Remove<span className="visually-hidden"> {item.title}</span>
				</button>
			</div>
		</li>
	);
}

export function BasketDialog({ ref }: { ref: React.RefObject<HTMLDialogElement | null> }) {
	const basket = useBasket();
	return (
		<dialog className="basket" ref={ref} aria-labelledby="basket-heading">
			<div className="basket__head">
				<h2 id="basket-heading">Your basket</h2>
				<button
					type="button"
					className="icon-button"
					aria-label="Close basket"
					onClick={() => ref.current?.close()}
				>
					<Icon name="close" size={24} />
				</button>
			</div>
			{basket.length === 0 ? (
				<p className="basket__empty">No products in the basket.</p>
			) : (
				<>
					<ul className="basket__lines">
						{basket.map((line) => (
							<Line key={line.id} line={line} />
						))}
					</ul>
					<p className="basket__total">
						<span>Total</span>
						<strong>{formatPrice(basketTotal(basket))}</strong>
					</p>
				</>
			)}
			<p className="basket__note">
				Prototype basket: it is saved in this browser only and nothing is booked or charged.
				Bookings are completed on baysixty6.com.
			</p>
		</dialog>
	);
}
