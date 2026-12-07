import { ADDRESS, ADDRESS_LINES, TRANSPORT } from "../data/site.ts";
import { MapEmbed } from "./MapEmbed.tsx";

const { latitude, longitude } = ADDRESS;

export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

export function ParkAddress() {
	return (
		<address className="park-address">
			<strong>{ADDRESS.name}</strong>
			{ADDRESS_LINES.map((line) => (
				<span key={line}>{line}</span>
			))}
		</address>
	);
}

export function Transport() {
	return (
		<dl className="transport">
			<dt>Tube</dt>
			<dd>
				{TRANSPORT.tube.lines.map((line) => (
					<span
						key={line.name}
						className="tube-line"
						style={{ "--line-colour": line.colour, "--line-ink": line.ink }}
					>
						{line.name}
					</span>
				))}
				<span>{TRANSPORT.tube.stations.join(" · ")}</span>
			</dd>
			<dt>Bus</dt>
			<dd>{TRANSPORT.bus.join(", ")}</dd>
		</dl>
	);
}

export function ParkMap() {
	const box = [longitude - 0.008, latitude - 0.0035, longitude + 0.008, latitude + 0.0035].join(
		",",
	);
	return (
		<MapEmbed
			title="Map showing BAYSIXTY6 Skate Park on Acklam Road"
			src={`https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${latitude},${longitude}`}
		/>
	);
}
