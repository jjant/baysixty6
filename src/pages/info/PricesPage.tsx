import { PageLayout } from "../../components/PageLayout.tsx";
import { type PriceRow, PriceTable } from "../../components/PriceTable.tsx";
import { BOOKING_SLUGS, bookable, type Category } from "../../data/bookings.ts";
import { EQUIPMENT_HIRE, HIRE_DEPOSIT, REGULAR_NIGHTS } from "../../data/site.ts";
import { formatPrice } from "../../lib/money.ts";
import { link } from "../../links.ts";
import { href } from "../../routes.ts";

const bookings = (category: Category): PriceRow[] =>
	BOOKING_SLUGS.filter((slug) => bookable(slug).category === category).map((slug) => {
		const item = bookable(slug);
		return {
			name: item.title,
			detail: item.when,
			price: `${item.priceIsFrom ? "From " : ""}${formatPrice(item.price)}`,
			href: href({ name: "booking", slug }),
		};
	});

const nights: PriceRow[] = REGULAR_NIGHTS.map((night) => ({
	name: night.name,
	detail: night.note ? `${night.when}. ${night.note}` : night.when,
	price: formatPrice(night.price),
	href: link(night.path),
}));

const hire: PriceRow[] = EQUIPMENT_HIRE.map((item) => ({
	name: item.name,
	...(item.note === undefined ? {} : { detail: item.note }),
	price: formatPrice(item.price),
}));

export function PricesPage() {
	return (
		<PageLayout id="prices" lead="Session, Club and Event pricing">
			<p>
				Prices are really important to us. BAYSIXTY6 provides a safe and secure environment with a
				staffed and managed state of the art skate facility, doing all we can to keep the cost of
				skating all year round to a minimum.
			</p>

			<PriceTable caption="Sessions, passes and clubs" rows={bookings("skate-park")} />
			<PriceTable caption="Regular nights" rows={nights} />
			<PriceTable caption="Skate Academy" rows={bookings("skate-academy")} />
			<PriceTable caption="Equipment hire" rows={hire} />
			<p className="fine-print">
				Equipment hire needs a {formatPrice(HIRE_DEPOSIT)} returnable deposit.{" "}
				<a href={link("/find-us/equipment-hire/")}>More about equipment hire</a>.
			</p>

			<h2>About our prices</h2>
			<p>
				After raising our entry prices for the first time in ten years in early 2016, and by only
				£1, we managed to reverse those rises on re-opening in August 2020 after months of closure.
			</p>
			<p>
				In October 2022, due to rising costs, we had no choice but to reinstate those former entry
				prices, taking us back to prices last seen in March 2020.
			</p>
			<p>
				In June 2024 our costs rose again, and despite minimising them as much as possible we were
				left with no choice but to pass the remainder on with higher entry pricing. This is however
				the first real rise in our prices since 2016.
			</p>
			<p>
				It is a <a href={link("/charity/")}>charitable object</a> of ours to keep access fees to our
				services as low as our delivery costs permit.
			</p>
			<p>Thank you for your continued support.</p>

			<p>
				<a className="button" href={link("/find-us/opening-times/")}>
					See our session times
				</a>
			</p>
		</PageLayout>
	);
}
