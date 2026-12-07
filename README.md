# BAYSIXTY6 website: redesign proposal

A proposal for a faster front end for [baysixty6.com](https://www.baysixty6.com), the skate park under the Westway in North Kensington, London.

**Live preview: <https://jjant.github.io/baysixty6/>**

This is not the official website and it is not affiliated with BAYSIXTY6. It is a volunteer prototype, built by a regular at the park, to show what the site could feel like. Nothing can be bought here: the basket lives in your browser only, and Sign in, Join, the shop and every page that has not been rebuilt link to the real site. The preview is marked `noindex` so it does not compete with the real site in search results.

## What is in it

- **Home page** with the same sections as the current one, in the same order: promos, book and join, doors and session times, learn to skate, the shop, opening times, find us, about.
- **Bookings** (`/book/`): what is on in the next 24 hours, every session, pass and lesson, the regular nights and the weekly opening schedule.
- **A page per bookable** (`/book/<slug>/`), the equivalent of the current `/product/…` pages: Day Session, Evening Session, Beginners Only, After School Club, Day Pass, Day & Evening Pass, Group Skateboard Lesson (Adult Beginners) and One to One Skateboard Lesson. Each one has the price, what is included, a date and time picker, a people counter and an add to basket button.
- Opening status in the header ("Open until 9pm"), worked out in London time whatever the visitor's time zone.

The look follows the current site on purpose: white background, the navy buttons, the teal accent, condensed bold headings, the same navigation labels and the same wording. The aim is that a regular would recognise it straight away.

## Why

The current home page, as loaded in December 2026:

|                        | Current site                 | This prototype                                                     |
| ---------------------- | ---------------------------- | ------------------------------------------------------------------ |
| HTML for the home page | 383 KB                       | 35 KB                                                              |
| Script tags            | 80 (54 external files)       | 1                                                                  |
| Images                 | 120, of which 32 load lazily | 4, all but the hero lazy, in AVIF and WebP (no product photos yet) |
| Stylesheet             | theme plus one per plugin    | one file, 23 KB (5.5 KB gzipped)                                   |

Most of that weight comes from the page builder, the slider, the booking calendar and the shop plugin each shipping their own scripts and styles to every page, whether the page uses them or not.

Here every page is plain HTML generated at build time, so text and layout show up before any JavaScript has run. JavaScript (89 KB gzipped) then adds the live parts: opening status, upcoming sessions, the booking form and the basket. Moving between pages uses the browser's own navigation with view transitions, and links are prerendered on hover where the browser supports it.

## What is real and what is not

- **Prices, session times and opening hours** are the ones published on baysixty6.com (timetable and price list from 2025, home page from December 2026). They may be out of date.
- **Availability numbers are sample data**, generated from a fixed formula. They are not the park's real bookings or capacities. The same goes for the times offered for one to one lessons.
- **Term dates and closures**: only Christmas and New Year closures are modelled.
- **Photos** are real photos of the park published under Creative Commons, not the park's own. See the credits below. The header uses typeset text where the logo would go.

## What it would take to make it real

The booking, basket, accounts and shop on the real site run on WordPress and WooCommerce. This front end could sit in front of that same back end, reading sessions and availability from its API and handing the basket over at checkout, so none of the park's admin tools or order history would need to change. That work is not done here and needs a conversation with whoever runs the current site.

## Stack

- [React 19](https://react.dev) with the React Compiler, [TypeScript](https://www.typescriptlang.org) in its strictest settings
- [Vite](https://vite.dev) for the build, with every page prerendered to static HTML and hydrated on the client
- Plain CSS with cascade layers and nesting, processed by Lightning CSS; one self-hosted variable font
- [Biome](https://biomejs.dev) for linting and formatting, [Vitest](https://vitest.dev) and Testing Library for tests
- [lefthook](https://lefthook.dev) and commitlint for [Conventional Commits](https://www.conventionalcommits.org)
- GitHub Actions for checks and the deploy to GitHub Pages

No router, no state library, no CSS framework, no analytics and no cookies.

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
  data/         sessions, prices, navigation, photo credits: the content
  lib/          London time, the timetable, money, the basket store
  components/   header, footer, booking panel, session list, timetable
  pages/        home, bookings, a bookable, not found
  styles/       one CSS file per area
  routes.ts     the list of pages and their URLs
scripts/
  prerender.ts  renders every route to HTML after the build
docs/
  explorations/ early design directions, kept for reference
```

To change a price or a session time, edit `src/data/bookings.ts`. The timetable, the session list and the booking pages all read from it.

## Credits

BAYSIXTY6, its name and its content belong to BAYSIXTY6 Limited. They are used here only to illustrate the proposal.

Photos, all [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped and re-encoded:

- Matt Brown, via Wikimedia Commons
- Ungry Young Man, via Flickr (two photos)
- Caetano Candal Sato, via Flickr

Links to each original are in the site footer and in `src/data/photos.ts`.

[Open Sans](https://fonts.google.com/specimen/Open+Sans) is used under the SIL Open Font License.
