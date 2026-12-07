/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

// The preview is served from https://jjant.github.io/baysixty6/. Set BASE_PATH=/ to build for a domain root.
const base = process.env["BASE_PATH"] ?? "/baysixty6/";
if (!base.startsWith("/") || !base.endsWith("/")) {
	throw new Error(`BASE_PATH must start and end with a slash, got "${base}"`);
}

export default defineConfig({
	base,
	plugins: [react({ compiler: true }), imagetools()],
	css: { transformer: "lightningcss" },
	build: {
		target: "baseline-widely-available",
		cssMinify: "lightningcss",
		// One stylesheet for the whole site: it is small and every page needs most of it.
		cssCodeSplit: false,
	},
	// Dev servers stay on loopback.
	server: { host: "127.0.0.1" },
	preview: { host: "127.0.0.1" },
	test: {
		environment: "happy-dom",
		include: ["src/**/*.test.{ts,tsx}"],
	},
});
