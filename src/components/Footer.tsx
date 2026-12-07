import { footerLinks } from "../data/nav.ts";
import { photos } from "../data/photos.ts";
import { INSTAGRAM, OFFICIAL_SITE } from "../data/site.ts";
import { Icon } from "./Icon.tsx";

export function Footer() {
	return (
		<footer className="site-footer">
			<div className="container site-footer__inner">
				<p className="site-footer__copyright">© Copyright – BAYSIXTY6 LIMITED</p>
				<ul className="site-footer__links">
					{footerLinks.map((link) => (
						<li key={link.label}>
							<a href={link.href}>{link.label}</a>
						</li>
					))}
					<li>
						<a href={INSTAGRAM} aria-label="BAYSIXTY6 on Instagram">
							<Icon name="instagram" size={16} />
						</a>
					</li>
				</ul>
			</div>
			<div className="container site-footer__small">
				<p>
					This is an unofficial redesign proposal, built by a volunteer. The official website is{" "}
					<a href={OFFICIAL_SITE}>baysixty6.com</a>. Names, logos and copy belong to BAYSIXTY6
					Limited.
				</p>
				<p>
					Photos:{" "}
					{Object.values(photos).map(({ credit }, index) => (
						<span key={credit.url}>
							{index > 0 && "; "}
							<a href={credit.url}>“{credit.title}”</a> by {credit.author} ({credit.source},{" "}
							<a href={credit.licence.url}>{credit.licence.name}</a>)
						</span>
					))}
					. Resized and cropped.
				</p>
			</div>
		</footer>
	);
}
