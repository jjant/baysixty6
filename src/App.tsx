import { useRef } from "react";
import { BasketDialog } from "./components/BasketDialog.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { Seo } from "./components/Seo.tsx";
import { OFFICIAL_SITE } from "./data/site.ts";
import { BasketDialogContext } from "./hooks/useBasket.ts";
import { BookingPage } from "./pages/BookingPage.tsx";
import { BookingsPage } from "./pages/BookingsPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";
import { useRoute } from "./router.tsx";
import { pageKey, type Route } from "./routes.ts";

function Page({ route }: { route: Route }) {
	switch (route.name) {
		case "home":
			return <HomePage />;
		case "bookings":
			return <BookingsPage />;
		case "booking":
			return <BookingPage slug={route.slug} />;
		case "notFound":
			return <NotFoundPage />;
	}
}

export function App() {
	const route = useRoute();
	const basketDialog = useRef<HTMLDialogElement>(null);
	const openBasket = () => basketDialog.current?.showModal();

	return (
		<BasketDialogContext value={openBasket}>
			<Seo route={route} />
			<a className="skip-link" href="#main">
				Skip to content
			</a>
			<p className="proposal-bar">
				Redesign proposal, not the official BAYSIXTY6 website. Availability shown here is sample
				data. The real site is <a href={OFFICIAL_SITE}>baysixty6.com</a>.
			</p>
			<Header />
			<main id="main">
				<Page route={route} />
			</main>
			<Footer />
			{/* Keyed by page, so the drawer never stays open over a page it was not opened on. */}
			<BasketDialog key={pageKey(route)} ref={basketDialog} />
		</BasketDialogContext>
	);
}
