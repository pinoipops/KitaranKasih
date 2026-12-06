Teman Kitaran — Fix TK-AUD-001: onboarding top clipping

Scope: One CSS class change in src/components/screens/OnboardingModal.tsx.

Change:
  items-center
To:
  items-start sm:items-center

Rationale:
On narrow screens, vertically centering content taller than the viewport can place the top of the content above scrollY=0, making the logo inaccessible. Top-aligning the outer flex container on small screens allows the overflow container to begin at the top; at sm and wider viewports, the existing centered presentation is retained.

Important:
- This patch has NOT been applied to the source repository because the source project was not included in the uploaded evidence ZIP. The ZIP contains screenshots and reports only.
- Apply only after confirming that line 72 still contains the exact original class string.
- Do not overwrite unrelated changes.

Required verification after applying:
1. Start the app using the project’s documented commands.
2. Capture the welcome screen at 320 x 568 CSS px with scrollY=0. Confirm the full logo is visible.
3. Confirm the page can scroll to the bottom and the primary button remains accessible.
4. Check 360 x 800, 390 x 844, 430 px wide, 768 px tablet and 1280 px desktop.
5. Run npm.cmd test and npm.cmd run build.
6. Compare screenshots before/after. If the logo remains clipped or vertical centering causes another issue, stop and inspect the full component rather than adding arbitrary CSS overrides.
