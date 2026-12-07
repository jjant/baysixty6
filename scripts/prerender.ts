/**
 * Turns the client build into static pages: renders every route to HTML with the
 * server build and writes one `index.html` per route, plus `404.html` for GitHub Pages
 * and, when the build is meant to be indexed, `robots.txt` and `sitemap.xml`.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

type ServerEntry = typeof import("../src/entry-server.tsx");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const clientDir = join(root, "dist");
const serverDir = join(root, "dist-server");

const { render, crawlerFiles, PAGE_ROUTES, pageKey, toPath } = (await import(
	pathToFileURL(join(serverDir, "entry-server.js")).href
)) as ServerEntry;

const ROOT_TAG = '<div id="root">';
const HEAD_MARKER = "<!--app-head-->";

const template = await readFile(join(clientDir, "index.html"), "utf8");
for (const marker of [HEAD_MARKER, "<!--app-html-->", ROOT_TAG]) {
	if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`);
}

async function writePage(file: string, route: Parameters<typeof render>[0]): Promise<void> {
	const page = await render(route);
	// Function replacers: the rendered HTML may contain `$` sequences that `replace` would expand.
	const html = template
		.replace(ROOT_TAG, () => `<div id="root" data-page="${pageKey(route)}">`)
		// The closing marker lets the client find these tags again if it has to start over.
		.replace(HEAD_MARKER, () => `${HEAD_MARKER}\n\t\t${page.head}\n\t\t<!--/app-head-->`)
		.replace("<!--app-html-->", () => page.html);
	await mkdir(dirname(file), { recursive: true });
	await writeFile(file, html);
}

for (const route of PAGE_ROUTES) {
	await writePage(join(clientDir, toPath(route), "index.html"), route);
}
await writePage(join(clientDir, "404.html"), { name: "notFound" });

const extras = crawlerFiles();
for (const { path, content } of extras) {
	await writeFile(join(clientDir, path), content);
}

await rm(serverDir, { recursive: true, force: true });
console.log(
	[`Prerendered ${PAGE_ROUTES.length} pages and 404.html`, ...extras.map(({ path }) => path)].join(
		", ",
	),
);
