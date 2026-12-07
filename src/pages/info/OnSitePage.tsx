import { PageLayout } from "../../components/PageLayout.tsx";
import { link } from "../../links.ts";

const FACILITIES = [
	"Disabled access",
	"Lockers",
	"Bike racks",
	"Reception desk",
	"Indoor viewing area with free WiFi",
	"Sofas, tables and chairs",
	"Male, female and disabled conveniences",
	"First Aid room",
	"Drinks and sweets vending",
	"Outdoor seating",
	"Video projection wall",
	"Public address system",
] as const;

export function OnSitePage() {
	return (
		<PageLayout id="on-site">
			<h2>Our facilities</h2>
			<ul className="columns">
				{FACILITIES.map((facility) => (
					<li key={facility}>{facility}</li>
				))}
			</ul>
			<p>
				<a href={link("/find-us/equipment-hire/")}>Hire</a> or <a href={link("/shop/")}>purchase</a>{" "}
				equipment when you arrive.
			</p>

			<h2>Skate Shop</h2>
			<p>Supplying:</p>
			<ul>
				<li>
					<a href={link("/product-category/skate-shop/hardware/")}>
						Completes, decks, trucks, wheels, bearings and bolts
					</a>
				</li>
				<li>
					<a href={link("/product-category/skate-shop/protection/")}>
						Helmets, pads and safety equipment for all ages
					</a>
				</li>
				<li>
					<a href={link("/product-category/skate-shop/clothing/")}>Clothing</a>,{" "}
					<a href={link("/product-category/skate-shop/shoes/")}>footwear</a> and{" "}
					<a href={link("/product-category/skate-shop/accessories/")}>accessories</a>
				</li>
			</ul>

			<h2>Venue Hire</h2>
			<p>
				Parties, presentations, demonstrations, castings, corporate days out, promo programme and
				advertising shoots. <a href={link("/find-us/venue-hire/")}>Hire BAYSIXTY6</a>.
			</p>
		</PageLayout>
	);
}
