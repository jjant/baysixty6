# BAYSIXTY6 website: redesign proposal

A proposal for a faster front end for [baysixty6.com](https://www.baysixty6.com), the skate park under the Westway in North Kensington, London.

**Live preview: <https://jjant.github.io/baysixty6/>**

This is not the official website and it is not affiliated with BAYSIXTY6. It is a volunteer prototype, built by a regular at the park, to show what the site could feel like. Nothing can be bought here: the basket lives in your browser only, and Sign in, Join, the shop and every page that has not been rebuilt link to the real site. The preview is marked `noindex` so it does not compete with the real site in search results.

## What is in it

Every page lives at the same path as on baysixty6.com, so existing links and search rankings would carry over.

- **Home page** with the same sections as the current one, in the same order: promos, book and join, doors and session times, learn to skate, the shop, opening times, find us, about.
- **Bookings** (`/product-category/bookings/`): what is on in the next 24 hours, every session, pass and lesson, the regular nights and the weekly opening schedule.
- **A page per bookable** (`/product/<slug>/`): Day Session, Evening Session, Beginners Only, After School Club, Day Pass, Day & Evening Pass, Group Skateboard Lesson (Adult Beginners) and One to One Skateboard Lesson. Each one has the price, what is included, a date and time picker, a people counter and an add to basket button.
- **Info**: Find Us, Opening Times, Prices, Equipment Hire, Venue Hire, On Site and Rules (`/find-us/…`), with the park's own text.
- **Skate Academy** (`/skate-academy/`), **Community** (`/charity/`) and **About** (`/about/`).
- Opening status in the header ("Open until 9pm"), worked out in London time whatever the visitor's time zone, including the Christmas and Notting Hill Carnival closures.

Links to anything not rebuilt yet (the shop, the blog, events, accounts, terms) go to the real site. When a page is added here, every link to it switches over on its own, because links are written as baysixty6.com paths.

The look follows the current site on purpose: white background, the navy buttons, the teal accent, condensed bold headings, the same navigation labels and the same wording. The aim is that a regular would recognise it straight away.

## Why

The current home page, as loaded in December 2026:

|                        | Current site                 | This prototype                                                     |
| ---------------------- | ---------------------------- | ------------------------------------------------------------------ |
| HTML for the home page | 383 KB                       | 37 KB                                                              |
| Script files           | 54                           | 1                                                                  |
| Images                 | 120, of which 32 load lazily | 4, all but the hero lazy, in AVIF and WebP (no product photos yet) |
| Stylesheet             | theme plus one per plugin    | one file, 26 KB (6 KB gzipped)                                     |

Most of that weight comes from the page builder, the slider, the booking calendar and the shop plugin each shipping their own scripts and styles to every page, whether the page uses them or not.

Lighthouse (mobile, throttled) scores 100 for performance, accessibility, best practices and SEO on the home page, a booking page and the information pages, when built for indexing.

## How it is rendered

- **Server rendered at build time.** React renders every page to HTML during the build, so text, layout and metadata arrive in the first response and show up before any JavaScript has run. The output is plain files, which is why it can be hosted on GitHub Pages or any static host.
- **Hydrated in the browser.** JavaScript (101 KB gzipped, one file) then adds the live parts: opening status, upcoming sessions, the booking form and the basket.
- **A single page app after that.** Clicking a link swaps the page in place instead of loading a new document: no flash and nothing downloaded again. It uses the History API with view transitions where the browser has them, restores scroll on Back, and moves keyboard and screen reader focus to the new page's heading. Links are ordinary `<a href>`, so opening in a new tab, the first visit and browsers without JavaScript all get the prerendered page.

Rendering on each request instead (for live availability, say) would use the same `render(route)` function from `src/entry-server.tsx` behind a small Node or edge server.

## Search engines and sharing

Each page has its own title, description, canonical URL, Open Graph and Twitter card with a 1200x630 image, and structured data: the park as a `SportsActivityLocation` with address, coordinates, phone and opening hours; each booking as a `Product` with its price; breadcrumbs everywhere. React keeps all of it in step as you move between pages.

The preview build adds `noindex` to every page. A build for the park's own domain is indexable and also writes `sitemap.xml` and `robots.txt`:

```sh
BASE_PATH=/ VITE_SITE_ORIGIN=https://www.baysixty6.com VITE_INDEXABLE=true pnpm build
```

## What is real and what is not

- **Prices, session times, opening hours and page text** are the ones published on baysixty6.com (pages archived in 2025, home page from December 2026). They may be out of date. Where the park's own pages disagree with each other on a price, the price list wins.
- **Availability numbers are sample data**, generated from a fixed formula. They are not the park's real bookings or capacities. The same goes for the times offered for one to one lessons.
- **Term dates**: After School Club is shown every weekday, with a "term time only" label.
- **Photos** are real photos of the park published under Creative Commons, not the park's own. See the credits below. The header uses typeset text where the logo would go.

## What it would take to make it real

The booking, basket, accounts and shop on the real site run on WordPress and WooCommerce. This front end could sit in front of that same back end, reading sessions and availability from its API and handing the basket over at checkout, so none of the park's admin tools or order history would need to change. That work is not done here and needs a conversation with whoever runs the current site. So do the park's own photos and logo, and the pages that are not rebuilt yet.

## Stack

- [React 19](https://react.dev) with the React Compiler, [TypeScript](https://www.typescriptlang.org) in its strictest settings
- [Vite](https://vite.dev) for the build, with every page prerendered to static HTML and hydrated on the client
- A small router over the History API; no routing library
- Plain CSS with cascade layers and nesting, processed by Lightning CSS; one self-hosted variable font
- [Biome](https://biomejs.dev) for linting and formatting, [Vitest](https://vitest.dev) and Testing Library for tests
- [lefthook](https://lefthook.dev) and commitlint for [Conventional Commits](https://www.conventionalcommits.org)
- GitHub Actions for checks and the deploy to GitHub Pages

No state library, no CSS framework, no analytics and no cookies.

## Running it

You need Node 24 and pnpm.

```sh
pnpm install
pnpm dev        # http://127.0.0.1:5173/baysixty6/
pnpm check      # lint, types and tests
pnpm build      # static site in dist/
pnpm preview    # serve dist/ locally
```

## Layout

```
src/
  data/         sessions, prices, pages, navigation, photo credits: the content
  lib/          London time, the timetable, money, the basket store, structured data
  components/   header, footer, booking panel, session list, timetable, page layout
  pages/        home, bookings, a bookable, the information pages, not found
  styles/       one CSS file per area
  routes.ts     the list of pages and their URLs
  router.tsx    client-side navigation
  links.ts      keeps a link in the site when the page exists here
scripts/
  prerender.ts  renders every route to HTML after the build
docs/
  explorations/ early design directions, kept for reference
```

To change a price or a session time, edit `src/data/bookings.ts`. The timetable, the session list, the price list, the booking pages and the structured data all read from it.

## Credits

BAYSIXTY6, its name and its content belong to BAYSIXTY6 Limited. They are used here only to illustrate the proposal.

Photos, all [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped and re-encoded:

- Matt Brown, via Wikimedia Commons
- Ungry Young Man, via Flickr (two photos)
- Caetano Candal Sato, via Flickr

Links to each original are in the site footer and in `src/data/photos.ts`.

[Open Sans](https://fonts.google.com/specimen/Open+Sans) is used under the SIL Open Font License.
