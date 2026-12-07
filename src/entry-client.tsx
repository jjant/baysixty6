import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { matchLocation, pageKey, pageMeta } from "./routes.ts";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/components.css";
import "./styles/home.css";
import "./styles/booking.css";

const root = document.getElementById("root");
if (!root) throw new Error("The page is missing its #root element");

const route = matchLocation(window.location.pathname);
const app = (
	<StrictMode>
		<App route={route} />
	</StrictMode>
);

if (root.dataset["page"] === pageKey(route)) {
	// Built pages arrive as HTML; attach behaviour to what is already there.
	hydrateRoot(root, app);
} else {
	// The dev server serves an empty shell, and some hosts answer unknown URLs with
	// another page's HTML. Either way, render this route from scratch.
	root.replaceChildren();
	document.title = pageMeta(route).title;
	createRoot(root).render(app);
}
