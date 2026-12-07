import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { Router } from "./router.tsx";
import { matchLocation, pageKey } from "./routes.ts";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/components.css";
import "./styles/home.css";
import "./styles/booking.css";
import "./styles/pages.css";

/** Drop the `<head>` tags of whichever page the HTML was built for; React adds this route's own. */
function removePrerenderedHead(): void {
	const comments = document.createNodeIterator(document.head, NodeFilter.SHOW_COMMENT);
	let start: Node | null = null;
	let end: Node | null = null;
	for (let node = comments.nextNode(); node !== null; node = comments.nextNode()) {
		if (node.nodeValue === "app-head") start = node;
		if (node.nodeValue === "/app-head") end = node;
	}
	if (start === null || end === null) return;
	while (start.nextSibling !== null && start.nextSibling !== end) start.nextSibling.remove();
}

const root = document.getElementById("root");
if (!root) throw new Error("The page is missing its #root element");

const path = window.location.pathname;
const route = matchLocation(path);
const app = (
	<StrictMode>
		<Router initialPath={path}>
			<App />
		</Router>
	</StrictMode>
);

if (root.dataset["page"] === pageKey(route)) {
	// Built pages arrive as HTML; attach behaviour to what is already there.
	hydrateRoot(root, app);
} else {
	// The dev server serves an empty shell, and some hosts answer unknown URLs with
	// another page's HTML. Either way, render this route from scratch.
	root.replaceChildren();
	removePrerenderedHead();
	createRoot(root).render(app);
}
