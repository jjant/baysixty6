import { useState } from "react";

/**
 * An interactive map costs a third-party iframe, its scripts and its tiles. Most visitors
 * only need the address, so the map is fetched when someone asks to see it.
 */
export function MapEmbed({ title, src }: { title: string; src: string }) {
	const [shown, setShown] = useState(false);
	return (
		<div className="map">
			{shown ? (
				<iframe
					title={title}
					src={src}
					referrerPolicy="no-referrer"
					sandbox="allow-scripts allow-same-origin"
				/>
			) : (
				<button type="button" className="button button--light" onClick={() => setShown(true)}>
					Show map
				</button>
			)}
		</div>
	);
}
