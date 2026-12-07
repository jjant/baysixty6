import { type Schema, serializeSchema } from "../lib/structured-data.ts";

/** Structured data for search engines, embedded where the content it describes is drawn. */
export function JsonLd({ schema }: { schema: Schema }) {
	return <script type="application/ld+json">{serializeSchema(schema)}</script>;
}
