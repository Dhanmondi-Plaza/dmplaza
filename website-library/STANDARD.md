# Template-first website engineering

Apply to new sites and meaningful website changes. Start with the smallest useful visitor flow and preserve approved behavior throughout the build.

1. Check the shared library, the site's implementation and the approved external source register before designing a component. Import a pinned, licensed implementation when it fits. Record the gap before writing custom UI.
2. Register each component, page template and motion preset with source, revision, license or internal reuse scope, dependencies, supported configuration, approval and live preview. Retain required license notices and asset credits.
3. Keep reference layout, proportions, breakpoints, motion choreography, durations, easing and reduced-motion behavior intact. Use supported properties, content, tokens and theme configuration for branding. Obtain explicit approval for substitutions, redesigns or baseline changes. Keep visual code out of unrelated functionality changes.
4. Run keyboard, accessibility, error, interaction and integration checks, plus rendered Playwright visual regression at 390, 768, 1024, 1440 and 1920 px. Test motion separately from deterministic screenshots. Check the workload most likely to affect performance. Publish diffs for review. CI must never write or approve a changed baseline.
5. In the Master Build Command Center, record the repository, deployed revision, production URL, stable development URL, protected task preview, viewport captures, pass/fail outcome and blockers. Keep preview data synthetic, credentials scoped to staging and production integrations disconnected. Require release approval for production visual changes.
