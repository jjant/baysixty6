import { REGULAR_NIGHTS } from "../data/site.ts";
import { formatPrice } from "../lib/money.ts";
import { link } from "../links.ts";

/** Skateboard Night, Girls Night and the other nights that repeat every week or month. */
export function RegularNights({ columns = false }: { columns?: boolean }) {
	return (
		<ul className={`price-list price-list--plain${columns ? " price-list--columns" : ""}`}>
			{REGULAR_NIGHTS.map((night) => (
				<li key={night.name}>
					<a href={link(night.path)}>
						<span>
							<strong>{night.name}</strong>
							<small>
								{night.when}
								{night.note && `. ${night.note}`}
							</small>
						</span>
						<span className="price-list__price">{formatPrice(night.price)}</span>
					</a>
				</li>
			))}
		</ul>
	);
}
