# PuckRated motion review

Apply this profile to PuckRated hockey interfaces across leagues. Use the existing brand palette, labels and data. Never delay interaction or a network response to display an animation.

| Priority | Interaction | Duration | Acceptance |
| --- | --- | --- | --- |
| P0 | Press, tooltip, tab | 80–120, 100–150, 150–200 ms | Selection and keyboard focus update immediately. Keep the sticky stack stable. |
| P0 | Loading to content | 200–300 ms | Keep readable status, avoid flashes, never hide an error or block input. |
| P0 | Table sort | 300–400 ms | Animate displacement by identity. Keep the final DOM order and sort direction authoritative. Fade long jumps. |
| P0 | Ring | 350–500 ms | Interpolate the prior qualified percentile. Unranked stays unranked. Preserve raw labels and neutral usage colors. |
| P0 | Heat and number | 200–300 and 250–350 ms | Match player or club, metric and units. Preserve precision, signs and percent suffix. Never sort on interpolated text. |
| P1 | Chart range | 400–500 ms | Match series and season. Preserve missing intervals. Keep scrubbing direct. Fade unrelated series. |
| P1 | Player and lineup | 220–350 ms | Match unique identities. Keep empty slots and reported sides. Avoid moving sticky ancestors. |
| P1 | Club change | 240–300 ms | Update accents together. Verify dark and light crests and numeric contrast. |

## Review protocol

At 320×740, 390×844 and 1440×900 check a reverse sort, metric switch, lineup to depth and back, opening a veteran profile, Career to Last 3 seasons and back, and a club change. Check no document overflow, clipped focus, lost scroll or stale final value. Repeat rapid switches and reduced motion. With reduced motion, apply final values immediately and cancel active animations. Scrolling alone must never replay an entrance. Keep scores and forecasts distinguishable. Record browser, widths, data source and any unverified paths. Static screenshots alone cannot verify timing.
