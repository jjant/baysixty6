import type { ReactNode } from "react";

interface SectionHeadingProps {
	readonly id?: string;
	readonly children: ReactNode;
	/** Optional link shown at the far end of the rule. */
	readonly action?: { readonly label: string; readonly href: string };
}

/** A heading followed by a hairline, the way section titles look on the current site. */
export function SectionHeading({ id, children, action }: SectionHeadingProps) {
	return (
		<div className="section-heading">
			<h2 id={id}>{children}</h2>
			<span className="section-heading__rule" aria-hidden="true" />
			{action && (
				<a className="section-heading__action" href={action.href}>
					{action.label}
				</a>
			)}
		</div>
	);
}
