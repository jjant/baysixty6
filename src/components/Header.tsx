import { type MouseEvent, useRef, useState } from "react";
import { accountLinks, areaLinks, mainNav } from "../data/nav.ts";
import { ACCOUNT_LINKS, INSTAGRAM, type NavItem } from "../data/site.ts";
import { useBasket, useOpenBasket } from "../hooks/useBasket.ts";
import { basketCount } from "../lib/basket.ts";
import { useCurrentHref, useRoute } from "../router.tsx";
import { href, pageKey, type Route } from "../routes.ts";
import { Icon } from "./Icon.tsx";
import { OpenStatus } from "./OpenStatus.tsx";

const clickedLink = (event: MouseEvent): boolean =>
	event.target instanceof Element && event.target.closest("a") !== null;

function NavLink({ item, className }: { item: NavItem; className?: string }) {
	const current = useCurrentHref();
	return (
		<a
			className={className}
			href={item.href}
			aria-current={item.href === current ? "page" : undefined}
		>
			{item.label}
		</a>
	);
}

function LinkList({ items, className }: { items: readonly NavItem[]; className: string }) {
	return (
		<ul className={className}>
			{items.map((item) => (
				<li key={item.label}>
					<NavLink item={item} />
				</li>
			))}
		</ul>
	);
}

/** Whether the page on screen belongs under this top-level menu item. */
function inSection(item: NavItem, route: Route, current: string | null): boolean {
	if (current === null) return false;
	if (route.name === "booking") return item.href === href({ name: "bookings" });
	return item.href === current || (item.children?.some((child) => child.href === current) ?? false);
}

function DesktopNav() {
	const route = useRoute();
	const current = useCurrentHref();
	// Submenus open on hover. Without a page load the pointer is still over the one that
	// was just used, so it is kept shut until the pointer leaves.
	const [dismissed, setDismissed] = useState<string | null>(null);

	return (
		<nav className="main-nav" aria-label="Main">
			<ul className="main-nav__list">
				{mainNav.map((item) => (
					// biome-ignore lint/a11y/useKeyWithClickEvents: the clicks come from the links inside, which a keyboard already activates
					<li
						key={item.label}
						className="main-nav__item"
						data-active={inSection(item, route, current) ? "" : undefined}
						data-dismissed={dismissed === item.label ? "" : undefined}
						onClick={(event) => clickedLink(event) && setDismissed(item.label)}
						onPointerLeave={() => setDismissed(null)}
					>
						<a
							className="main-nav__link"
							href={item.href}
							aria-current={item.href === current ? "page" : undefined}
						>
							{item.label}
							{item.children && <Icon name="chevron" size={12} />}
						</a>
						{item.children && <LinkList items={item.children} className="main-nav__sub" />}
					</li>
				))}
			</ul>
		</nav>
	);
}

function MobileMenu({ ref }: { ref: React.RefObject<HTMLDialogElement | null> }) {
	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: the clicks come from the links inside, which a keyboard already activates
		<dialog
			className="mobile-menu"
			ref={ref}
			aria-label="Menu"
			// Following a link no longer loads a new document, so the menu closes itself.
			onClick={(event) => clickedLink(event) && ref.current?.close()}
		>
			<div className="mobile-menu__head">
				<span className="logo">BAYSIXTY6</span>
				<button
					type="button"
					className="icon-button"
					aria-label="Close menu"
					onClick={() => ref.current?.close()}
				>
					<Icon name="close" size={24} />
				</button>
			</div>
			<nav aria-label="Main">
				<ul className="mobile-menu__list">
					{mainNav.map((item) =>
						item.children ? (
							<li key={item.label}>
								<details>
									<summary>
										{item.label}
										<Icon name="chevron" size={16} />
									</summary>
									<LinkList items={item.children} className="mobile-menu__sub" />
								</details>
							</li>
						) : (
							<li key={item.label}>
								<NavLink item={item} />
							</li>
						),
					)}
				</ul>
			</nav>
			<LinkList items={accountLinks} className="mobile-menu__account" />
		</dialog>
	);
}

export function Header() {
	const route = useRoute();
	const menu = useRef<HTMLDialogElement>(null);
	const openBasket = useOpenBasket();
	const count = basketCount(useBasket());

	return (
		<header className="site-header">
			<div className="topbar">
				<div className="container topbar__inner">
					<a className="topbar__social" href={INSTAGRAM} aria-label="BAYSIXTY6 on Instagram">
						<Icon name="instagram" size={16} />
					</a>
					<OpenStatus />
					<LinkList items={areaLinks} className="topbar__links topbar__links--areas" />
					<LinkList items={accountLinks} className="topbar__links topbar__links--account" />
				</div>
			</div>
			<div className="masthead">
				<div className="container masthead__inner">
					<a className="logo" href={href({ name: "home" })}>
						BAYSIXTY6<span className="visually-hidden"> Skate Park</span>
					</a>
					<DesktopNav />
					<div className="masthead__tools">
						<a className="icon-button" href={ACCOUNT_LINKS.search} aria-label="Search the shop">
							<Icon name="search" />
						</a>
						<button
							type="button"
							className="icon-button"
							aria-label={count === 0 ? "Basket, empty" : `Basket, ${count} in basket`}
							onClick={openBasket}
						>
							<Icon name="basket" />
							{count > 0 && <span className="icon-button__badge">{count}</span>}
						</button>
						<button
							type="button"
							className="icon-button masthead__menu"
							aria-label="Open menu"
							onClick={() => menu.current?.showModal()}
						>
							<Icon name="menu" size={24} />
						</button>
					</div>
				</div>
			</div>
			<MobileMenu key={pageKey(route)} ref={menu} />
		</header>
	);
}
