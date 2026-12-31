

## UI changes and release evidence

Apply to new screens, mockups, styling, navigation, forms, charts and changes to existing interactions. Preserve existing release checks.

1. Identify the user's task, primary action and affected states. Read nearby instructions, design docs, tokens and components. Inspect the current screen first. Reuse real brand assets and established controls. Remove duplicate information and avoid extra containers, explanations and taps.
2. Route work to available capabilities. For Figma sources use design-to-code and Code Connect where mapped. For charts use chart guidance, clear units, accessible labels and non-color cues. For major redesigns inspect relevant Mobbin flows when accessible. Record the actual reference and decision. If unavailable, disclose the gap and use a verified product reference. Never claim unseen references.
3. Render and inspect the changed flow with browser or device tools at 320, 390 and 1440 CSS pixels on web. Compare the same task and data side by side across mobile web, iOS and Android when those targets exist. Preserve native navigation, back behavior, keyboard and safe areas. Distinguish emulation from device tests.
4. Check first-screen hierarchy, wrapping, overflow, sticky controls at scroll boundaries, visible keyboard focus, accessible names, contrast, tap targets and zoom. Complete the main task and verify relevant loading, empty, denied, failed, retry and confirmed success states. Test saved data after reload where applicable. Fix defects and repeat. Add regression coverage for recurring failures.
5. Review rendered results separately from implementation. Keep sensitive data out of evidence. Never mark an untested flow verified. If blocked, identify the missing check and hold UI release. Record durable decisions in the closest relevant design doc or component test.

For UI pull requests put each of these labels on its own line followed by concrete results. Include a screenshot or recording link accessible to reviewers. The automated check validates evidence format only. Reviewers must inspect the evidence and confirm it matches the current revision.

- Task and reference:
- Viewports and findings:
- Keyboard and accessibility:
- Interaction and recovery:
- Visual evidence:
- Regression checks:

For a change matching UI file patterns with no user-visible impact, document the reason on a line beginning with "No UI impact:" for reviewer verification.
## Design Director · interaction review

For Astra and Codex UI work, start with the existing DesignOS brief and approved project references. Write the single user outcome and identify what carries across states. Favor one clear focal point, aligned type, progressive disclosure and uninterrupted identity. Reuse local motion tokens. Explain where a reference would hurt this specific task.

For history-based expansions use Python 3 and Playwright with Chromium. Run the following on both revisions with different EVIDENCE directories, local fixture data and no credentials. CHROME can override the executable.

    python .github/director.py LOCAL_URL TRIGGER_CSS DESTINATION_CSS TEMP_OVERLAY_CSS [SETUP_SELECTOR]

Use unique actionable selectors. For other interactions adapt the steps, end condition and reduced-motion assertion to the component. Keep sensitive screens out of captures. Inspect the start, moving, open and return images at each width alongside the frame coordinates in report.json. Review recordings separately at normal and slow speed. Look for duplicate subjects, reversals, abrupt handoffs, unreadable intermediate labels and lost context. Repeat on rapid interruption, slow data and pointer input. A missing capture, failed check or unresolved defect means revise and rerun before sign-off. Passing only verifies the measured conditions.

In a separate review pass compare A/B without implementation notes. State the first thing seen, whether the task became easier, the strongest objection and the exact frame or state that supports it. Preserve actual reviewer choices in the existing feedback library with reference, reason, scope and exceptions. Never convert a generated opinion to a human approval.

## Product preferences

For design work read designos/preferences.json filtered to the product before drafting. Match the area and viewport. Respect later direct corrections and avoid entries. Treat explore as unresolved. Compare a rendered candidate to established components and the relevant reference. Keep the three products separate. A preference never authorizes release or confirms a medical or operational claim. See docs/preview-studio.md for the review loop.
