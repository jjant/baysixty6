import fontUrl from "@fontsource-variable/open-sans/files/open-sans-latin-standard-normal.woff2?url";
import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { App } from "./App.tsx";
import { pageMeta, type Route } from "./routes.ts";

export { PAGE_ROUTES, pageKey, toPath } from "./routes.ts";

const escapeHtml = (value: string): string =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

/** Let Chromium prerender in-site links on hover, so the next page appears instantly. */
const speculationRules = JSON.stringify({
	prerender: [{ where: { href_matches: `${import.meta.env.BASE_URL}*` }, eagerness: "moderate" }],
});

function head(route: Route): string {
	const { title, description } = pageMeta(route);
	return [
		`<title>${escapeHtml(title)}</title>`,
		`<meta name="description" content="${escapeHtml(description)}" />`,
		`<link rel="preload" as="font" type="font/woff2" href="${escapeHtml(fontUrl)}" crossorigin />`,
		`<script type="speculationrules">${speculationRules}</script>`,
	].join("\n\t\t");
}

export interface RenderedPage {
	readonly head: string;
	readonly html: string;
}

export async function render(route: Route): Promise<RenderedPage> {
	const { prelude } = await prerender(
		<StrictMode>
			<App route={route} />
		</StrictMode>,
	);
	return { head: head(route), html: await new Response(prelude).text() };
}
