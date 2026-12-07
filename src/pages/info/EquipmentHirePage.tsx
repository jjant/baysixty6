import { PageLayout } from "../../components/PageLayout.tsx";
import { PriceTable } from "../../components/PriceTable.tsx";
import { EQUIPMENT_HIRE, HIRE_DEPOSIT } from "../../data/site.ts";
import { formatPrice } from "../../lib/money.ts";
import { link } from "../../links.ts";

export function EquipmentHirePage() {
	return (
		<PageLayout
			id="equipment-hire"
			lead="Don’t worry if you don’t already have your own equipment."
		>
			<PriceTable
				caption="Our equipment hire is currently"
				rows={EQUIPMENT_HIRE.map((item) => ({
					name: item.name,
					...(item.note === undefined ? {} : { detail: item.note }),
					price: formatPrice(item.price),
				}))}
			/>
			<p>
				We require a {formatPrice(HIRE_DEPOSIT)} returnable deposit for equipment hire. Other forms
				of deposit are accepted, such as phones and travel cards.
			</p>

			<h2>Ready to buy your own or need a replacement?</h2>
			<p>
				Find what you’re looking for in our <a href={link("/shop/")}>Shop</a> and pick it up when
				you arrive! Skateboards, helmets, elbow and knee pads are all available to hire or{" "}
				<a href={link("/product-category/skate-shop/protection/")}>buy</a>, in association with our
				protection provider Pro-Tec.
			</p>
		</PageLayout>
	);
}
