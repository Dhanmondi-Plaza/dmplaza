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

## Mobile framing and shared motion

The shared library has no responsive lighting layer. Reuse the internal Hillside lighting study over the existing poster, with its 1086 × 1448 coordinates. Reuse the gallery, navigation and page entrance from 9ef2453. No new dependencies. Local review at http://127.0.0.1:4201/ and its Partners and Careers routes. Owner signoff pending.

### Motion guidelines

Use 90 ms for press feedback, 180 ms for color and hover, 280 ms for menu entry and 400 ms for page entry. Keep keyboard focus immediate. Start the header progress line after 120 ms and the branded cover after 480 ms, with no artificial delay to navigation. Clear pending state on page restore. Retain the eight-second business gallery independently of the ten-second daylight, dusk and night phases. Crossfade the lighting over 1.8 seconds. Pause when the page or building is out of view. With reduced motion, show daylight and keep navigation feedback static.

## Brand rotation and notices

Reuse the internal c37d9db gallery and controls. The existing caption sat beneath the dark photo gradient on desktop. Position the notice at upper left above the overlay. Keep the eight-second cycle through manual selections, including on narrow landscape displays. Pause on keyboard focus, explicit pause, pointer interaction with the destination link or when off screen. Reduced motion starts paused. No added libraries or external assets. Review at /#businesses.

## Walking estimates and lighting progress

The existing timeline and visit template now use a single Web Animations clock for three ten-second phases and the progress divider. Reduced motion shows a static rule. No new dependencies. Internal reuse from 2be7836. Preview at / and /#location.

Source checks on 15 December 2026 used NYC GeoSearch for 167-14 Hillside Avenue, Jamaica, the NY Open Data MTA station entrance table i9wp-a4ja and the Queens GTFS feed at https://www.mta.info/developers. Approximate straight-line distances from the address point were 31 m to a 169 St entry stair, 109 m to eastbound stop 503984, 191 m to westbound stop 505161 and 231 m to eastbound stop 501903. At roughly 75–80 m per minute, rounded up for paths and crossings, allow about 1, 2 and 3–4 minutes respectively. These estimates are not field measurements.

## Mobile motion parity

Reuse the existing approach, drift and scene transition presets from e73aef4, for internal DM Plaza use. The earlier mobile crop disabled approach and the short-screen scroll guard also suppressed transitions. Keep the 4.6-second easing and use a 3% mobile zoom with the origin biased toward the roof to preserve the full facade. Leave scroll settling on taller screens only. No new assets or libraries. Reduced motion keeps the static opening and manual gallery. Review on / and /#businesses.

## Mobile audit preview

Internal reuse of the homepage, gallery, Careers filters and root layout from f39db81. The shared catalog has no missing-page template. Use the existing header, type and colors with one home link. No new dependencies or motion presets. Mobile consent flows below the introduction and Careers filters wrap. Owner review pending on codex/plaza-mobile-audit.
