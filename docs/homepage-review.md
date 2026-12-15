# DM Plaza preview revisions

The shared catalog covers the existing homepage and gallery, but has no partner detail template. Reuse the supplied partner layout and DM Plaza fonts. Internal use only, pending owner review. No added runtime dependencies.

| Source | Configuration | Review |
|---|---|---|
| Dhanmondi-Plaza/dmplaza a335238, index.html and public/concepts/explorer | Supplied building PNG, copy, destinations, horizontal input only. Retain selection and reveal timing, reduced motion and shadcn notice. | http://127.0.0.1:4199/ |
| Owner partner screenshot, December 15, 2026, and a335238 site typography | Categories, opportunities, email contacts, responsive grid | http://127.0.0.1:4199/partners |

## December 15 navigation review

The catalog does not include a shared Next.js variant of the static header or a loading transition. The subpage header reuses the homepage type, mark, destinations, responsive breakpoints and language preference. The root layout mounts it across local subpages. Navigation progress and the delayed logo use CSS and browser events. Reduced motion skips transition animations.

The building remains independent above the five-brand stage. Playback runs at eight-second intervals with the original 780 ms reveal. It stops for direct selections, page visibility changes and reduced motion. Preview paths are /, /#businesses, /partners and /careers on the existing local preview. Source is 2ae7bf2 plus this internal revision. No new dependencies or baseline approvals.
