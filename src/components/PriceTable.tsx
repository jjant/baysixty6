export interface PriceRow {
	readonly name: string;
	readonly detail?: string;
	readonly price: string;
	readonly href?: string;
}

/** A plain table of things and what they cost. */
export function PriceTable({ caption, rows }: { caption: string; rows: readonly PriceRow[] }) {
	return (
		<table className="price-table">
			<caption>{caption}</caption>
			<tbody>
				{rows.map((row) => (
					<tr key={row.name}>
						<th scope="row">
							{row.href === undefined ? row.name : <a href={row.href}>{row.name}</a>}
							{row.detail && <small>{row.detail}</small>}
						</th>
						<td>{row.price}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
