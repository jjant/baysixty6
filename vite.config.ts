/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

// The site is served from https://jjant.github.io/baysixty6/
const base = "/baysixty6/";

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
