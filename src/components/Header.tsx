import { useRef } from "react";
import { accountLinks, areaLinks, mainNav } from "../data/nav.ts";
import { ACCOUNT_LINKS, INSTAGRAM, type NavItem } from "../data/site.ts";
import { useBasket, useOpenBasket } from "../hooks/useBasket.ts";
import { basketCount } from "../lib/basket.ts";
import { href } from "../routes.ts";
import { Icon } from "./Icon.tsx";
import { OpenStatus } from "./OpenStatus.tsx";

function LinkList({ items, className }: { items: readonly NavItem[]; className: string }) {
	return (
		<ul className={className}>
			{items.map((item) => (
				<li key={item.label}>
					<a href={item.href}>{item.label}</a>
				</li>
			))}
		</ul>
	);
}

function DesktopNav() {
	return (
		<nav className="main-nav" aria-label="Main">
			<ul className="main-nav__list">
				{mainNav.map((item) => (
					<li key={item.label} className="main-nav__item">
						<a className="main-nav__link" href={item.href}>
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
		<dialog className="mobile-menu" ref={ref} aria-label="Menu">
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
								<a href={item.href}>{item.label}</a>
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
			<MobileMenu ref={menu} />
		</header>
	);
}
