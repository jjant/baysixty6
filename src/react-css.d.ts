export {};

declare module "react" {
	// Allow CSS custom properties in `style`, e.g. `style={{ "--session-colour": "#1d71b8" }}`.
	interface CSSProperties {
		[customProperty: `--${string}`]: string | number;
	}
}
