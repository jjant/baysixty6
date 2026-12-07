const PATHS = {
	instagram: (
		<>
			<rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
			<circle cx="12" cy="12" r="4" />
			<circle cx="17" cy="7" r="0.6" fill="currentColor" />
		</>
	),
	basket: (
		<>
			<path d="M3 4h2.2l2.3 11h10.2l1.8-8H6.4" />
			<circle cx="9" cy="19" r="1.3" />
			<circle cx="16.5" cy="19" r="1.3" />
		</>
	),
	search: (
		<>
			<circle cx="10.5" cy="10.5" r="6" />
			<path d="m15 15 5 5" />
		</>
	),
	menu: <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />,
	close: <path d="m5.5 5.5 13 13m0-13-13 13" />,
	chevron: <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />,
} as const;

export type IconName = keyof typeof PATHS;

/** Decorative line icons. Give the surrounding link or button its own accessible name. */
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
	return (
		<svg
			className="icon"
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.7"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			focusable="false"
		>
			{PATHS[name]}
		</svg>
	);
}
