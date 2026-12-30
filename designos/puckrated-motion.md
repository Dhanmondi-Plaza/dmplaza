# PuckRated motion review

Apply this profile to PuckRated hockey interfaces across leagues. Use the existing brand palette, labels and data. Never delay interaction or a network response to display an animation.

| Priority | Interaction | Duration | Acceptance |
| --- | --- | --- | --- |
| P0 | Press, tooltip, tab | 110, 130–180, 300 ms | Selection and keyboard focus update immediately. Keep the sticky stack stable. |
| P0 | Loading to content | 300–400 ms | Keep readable status, avoid flashes, never hide an error or block input. |
| P0 | Table sort | 520 ms | Animate displacement by identity. Keep the final DOM order and sort direction authoritative. Fade long jumps. |
| P0 | Ring | 650 ms | Interpolate the prior qualified percentile. Unranked stays unranked. Preserve raw labels and neutral usage colors. |
| P0 | Heat and number | 420–460 and 600 ms | Match player or club, metric and units. Preserve precision, signs and percent suffix. Never sort on interpolated text. |
| P1 | Chart range | 660–680 ms | Match series and season. Preserve missing intervals. Keep scrubbing direct. Fade unrelated series. |
| P1 | Player and lineup | 400–540 ms | Match unique identities. Keep empty slots and reported sides. Avoid moving sticky ancestors. |
| P1 | Club change | 480 ms | Update accents together. Verify dark and light crests and numeric contrast. |

## Review protocol

At 320×740, 390×844 and 1440×900 check a reverse sort, metric switch, lineup to depth and back, opening a veteran profile, Career to Last 3 seasons and back, and a club change. Check no document overflow, clipped focus, lost scroll or stale final value. Repeat rapid switches and reduced motion. With reduced motion, apply final values immediately and cancel active animations. Scrolling alone must never replay an entrance. Keep scores and forecasts distinguishable. Record browser, widths, data source and any unverified paths. Static screenshots alone cannot verify timing.

## Timing rationale

Use the [Carbon duration scale](https://carbondesignsystem.com/elements/motion/overview/) and [Fluent motion principles](https://fluent2.microsoft.design/motion/) as references. These are PuckRated choices. Start feedback immediately. Use 300 ms for an active underline or disclosure icon and 480 ms for directional navigation. Give rank changes and analytics more time to read. Retarget the current position on reversal. Preserve focus, final data and scroll, and use a fade for wrapped rows. Verify interrupted scoring splits return to their original value. Respect [WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).
