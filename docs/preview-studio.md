# Preview Studio

Push website changes to the staging branch of Dhanmondi-Plaza/dmplaza. The Vercel Git preview for dmplazahome updates /preview-studio on its stable branch alias after a successful build. Changes only on main, other branches or separate brand repositories do not enter staging automatically. Bring them into staging through the normal Git review process. The route returns 404 on production. Do not promote the preview deployment.

Use Staging website for the built homepage. Choose a section, language and viewport. Frames isolate scripts and block form submission and network actions. Production comparison reads public HTML separately. Check a functional change outside the isolated preview as well. Customer prototype is synthetic and uses its own templates, not native builds. Mobbin references for the menu, stepper and customization are Uber Eats c1202711-267b-4a3b-8e60-63a287cc59ae, Panera de77911a-aa4b-4dcd-8f7d-e25dc33cdd05 and Shake Shack 623786df-8c07-4f96-8c65-4811326e0678.

Save a baseline in the browser before pushing. Match the viewport and state. On auto refresh the selected view is restored and compared if a baseline exists. Review highlighted pixels before saving a replacement. The previous saved build is retained per view. Canvas snapshots approximate CSS and fonts. Record a decision and export the JSON for the reviewer. Decisions stay local and never grant permission to deploy. Use normal GitHub review for shared sign-off.

Regression check at 320, 390 and 1440 pixels in English and Bangla. Check all screen tabs, change drink size and quantity, confirm linked totals and simulated pickup. Retry a failed view. Save a baseline, compare an unchanged view, check that the hero is still visible and inspect the difference after a deliberate change. Verify production comparison, mobile horizontal scrolling, focus and that a new commit resets review status.

## DesignOS
Open DesignOS to capture the current preview or import designos.json together with all PNGs from an extracted visual-review artifact. Review each pair at actual scale, request changes, or record a specific candidate preference. Export and merge review entries by token into .github/design-reviews.json for that repository. Keep reasons free of personal data. Visual diff approval and GitHub review remain separate. Scores are model similarities for inspection only.

Open /preview-studio?review=pearl to compare the original and candidate from Pearl & Leaf PR 8. These are captured images. The English decision view uses the associated CI report. Other languages have layout tests only.

## Customer rehearsal

Open /preview-studio?app=home for the phone layout. Use ?app=parking, ?app=pearl or ?app=activity for direct entry and append &lang=bn for Bangla. Studio returns to the comparison view. The flow parameter in place of app opens the comparison directly. Web, iOS and Android panels share one synthetic session. Each profile has separate tab storage for the latest pickup, single-item bag and parking pass. Reset clears these across profiles. The 3D cup saves its own device preference when explicitly requested.

Use the Dec 21 parking QA reference. Review NY · QA1221 for two hours at $10, confirm B02, reload, extend by one hour for $5 and check the $15 receipt. Expiry uses New York time. Sample plates are fixed to keep personal data out of captures. Prices, time estimates, vehicle assignments and product variants are examples. This page cannot book, charge, issue a real pass or send an order to Toast.

Use the existing drink stepper and linked screen pattern. The drink builder passes its current base, sweetness and ice to the 3D cup. Saving there exposes a return link with the selected size and quantity. Change the next bag after checkout and verify the pickup stays unchanged. My activity links both services. The rehearsal allows one uncollected pickup at a time.

Run `python tests/customer-preview.py` from the repository root with Python Playwright and its Chromium installed. Optional environment variables CHROMIUM and EVIDENCE specify a browser executable and screenshot directory. The test intercepts requests locally and exercises English and Bangla at 320, 390 and 1440 CSS pixels, including overnight expiry, profile separation, recovery and the round trip through the cup.

## Weekly competitor library

Open DesignOS → Competitor benchmarks, or /preview-studio?op=benchmarks. The same preview-only gate applies. The first eight entries in designos/library.json identify our brands. Each entry is a category, unique display name and reviewed HTTPS host/path. Blank URLs stay on the watchlist. Do not add staff sites or credentials. Mannan is a public listing-style page of unverified ownership. The Sagar event page is a specific venue reference. The plaza has no direct category match. Parking is simulation-only.

Run in an isolated, disposable working copy on Node 24 with no secrets. Install playwright-core@1.66.1 without saving or updating the lockfile, then npx playwright-core install --with-deps chromium --only-shell. Run node designos/benchmark.mjs then node designos/test-benchmarks.mjs from the repository root. The UI test needs the preview route and its HTML files. Set CAPTURE=1 for ephemeral viewport JPEGs. Keep those out of Git. Review coverage, redirects and unexpected scores. Publish only designos/latest.json on staging against the audited revision. History is in Git. Do not promote. A failed coverage check keeps the existing results.

The baseline uses 320×740, 390×844 and 1440×900 Chromium pages. Width and touch emulation do not change the desktop user agent. Each score is the rounded sum of ten page checks defined in benchmark.mjs and explained in the UI. This supplements the creative reviewer and has no release authority. December 30 baseline QA exercised the DesignOS link, viewport options, all brand buttons, peer selection, the coverage table and production denial at all three sizes. Live purchase, reservation and authenticated journeys are excluded.


## PuckRated

Use the [PuckRated motion standard](../designos/puckrated-motion.md) for interactive reviews. Record timing and reduced-motion checks separately from the visual benchmark.

## Design memory and visual editor

Use DesignOS → Design memory (/preview-studio?op=lab) to find product guidance before changing a screen. The starter set in designos/preferences.json summarizes available dated user feedback through December 31, 2026. Dates identify conversation days. Prefer and avoid describe directions, not approvals of screenshots. Explore is unresolved. Recheck old operational details. Density is task-specific, especially patient access versus hockey graphics. Existing local reviews appear as history for recognized repositories.

Edit current view takes the first customer screen or first staging frame into a script-free, offline copy. Other projects can open rendered, self-contained HTML with inline styles. External fonts, assets, live interactions and some structural elements are omitted. Select an element in B to preview changes. The numeric menus constrain edits to a starter scale and colors come from the page. Reuse selected style matches the same tag, role and exact class list in the copy. Check states before exporting. Compare A/B scrolls sideways on small screens. Remember a reference page then check a second page at the same product and viewport. Matching uses role and first class. Differences are prompts for inspection.

Save suggested guidance only after checking scope. Edits are temporary. Export edits before replacing a view. Decisions and thumbnails stay per browser origin. Export brief includes all product rows, including history. Review exported rows manually for conflicts and private information before adding selected summaries to the shared JSON. Keep media local. No automated write to source, training, or deployment.

Review samples a 144-square grid for edge density, colors and differences. Compare screenshots with matching data. Record only a synthetic test tab or import a short clip. Recording stops at 30 seconds. Play through, slow down around peak changes and inspect the original. Gaps include decoding and playback effects. These heuristics cannot judge creative quality or measure true application FPS.

Run node designos/test-lab.mjs with playwright-core available as for benchmarks. Optional CHROME specifies the executable. CAPTURE=1 saves local screenshots. The test uses intercepted requests, emulated widths and a synthetic MediaRecorder stream. Manual browser permission and real device checks remain separate.
