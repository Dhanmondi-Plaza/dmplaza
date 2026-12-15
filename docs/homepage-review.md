# DM Plaza preview revisions

The shared catalog covers the existing homepage and gallery, but has no partner detail template. Reuse the supplied partner layout and DM Plaza fonts. Internal use only, pending owner review. No added runtime dependencies.

| Source | Configuration | Review |
|---|---|---|
| Dhanmondi-Plaza/dmplaza a335238, index.html and public/concepts/explorer | Supplied building PNG, copy, destinations, horizontal input only. Retain selection and reveal timing, reduced motion and shadcn notice. | http://127.0.0.1:4199/ |
| Owner partner screenshot, December 15, 2026, and a335238 site typography | Categories, opportunities, email contacts, responsive grid | http://127.0.0.1:4199/partners |

## December 15 navigation review

The catalog does not include a shared Next.js variant of the static header or a loading transition. The subpage header reuses the homepage type, mark, destinations, responsive breakpoints and language preference. The root layout mounts it across local subpages. Navigation progress and the delayed logo use CSS and browser events. Reduced motion skips transition animations.

The building remains independent above the five-brand stage. Playback runs at eight-second intervals with the original 780 ms reveal. It stops for direct selections, page visibility changes and reduced motion. Preview paths are /, /#businesses, /partners and /careers on the existing local preview. Source is 2ae7bf2 plus this internal revision. No new dependencies or baseline approvals.

## Mobile and Visit review

The catalog has the current gallery and homepage, but no compact three-link or pre-opening location section. Reuse the existing partners, buildout and careers destinations, floor-directory typography, event concept, plaza facade and wok assets. Internal DM Plaza reuse only. The revision follows 33ca27c. It adds no dependencies. A vertical gesture starting at the opening, gallery or directory settles after scrolling ends. Native proximity snapping is the fallback. Reduced motion uses ordinary scrolling. Local review at http://127.0.0.1:4199/#location and /#opportunities. Owner review pending.

## P0 and P1 preview

The shared catalog and 9274100 supply the homepage, gallery, motion timing, directory links and public-page layouts. There is no reusable cutaway or timed photo sequence in the catalog. Use an illustrative section based on the public floor assignments only, plus the existing images and native browser animation. No private plan data or new libraries. Internal DM Plaza use, owner review pending. Preview on http://127.0.0.1:4201/ with /#businesses, /#floor-directory, /partners and /careers. Gallery uses the eight-second interval, existing manual controls and reduced-motion preference. Restore 9274100 by switching back to the original preview at http://127.0.0.1:4199/.
