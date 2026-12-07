import { OFFICIAL_SITE } from "../data/site.ts";
import { href } from "../routes.ts";

export function NotFoundPage() {
	return (
		<div className="container page-head not-found">
			<h1>Page not found</h1>
			<p className="lead">
				This page has not been rebuilt here yet. It may still exist on{" "}
				<a href={OFFICIAL_SITE}>baysixty6.com</a>.
			</p>
			<p>
				<a className="button" href={href({ name: "home" })}>
					Back to the home page
				</a>{" "}
				<a className="button button--light" href={href({ name: "bookings" })}>
					Bookings
				</a>
			</p>
		</div>
	);
}
