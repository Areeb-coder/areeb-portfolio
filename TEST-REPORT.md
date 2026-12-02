# Test report

## Automated checks

- Production build: not run in this generation environment; dependencies have not been installed.
- Type checking: not run.
- Browser / visual QA: not run.
- Lighthouse / Core Web Vitals: not measured.

## Implemented checks and fallbacks

- Navigation controls target real page sections.
- Project links point to the corresponding public GitHub repositories; KnightForge also links to the supplied live site.
- Contact email button copies the address and falls back to a mailto link if clipboard access is denied.
- Command palette closes with Escape and supports Ctrl/Cmd+K.
- Chessboard squares are keyboard-focusable buttons.
- Reduced-motion preference is respected.
- Mobile layout breakpoints are defined for tablet, phone and narrow phone widths.

## Known follow-up work

- Install dependencies and run `npm run build` locally.
- Test on real mobile/tablet viewports and with keyboard-only navigation.
- Verify email and correct LinkedIn URL before release.
- Replace draft case-study wording with code-reviewed specifics and add real screenshots.
- Run Lighthouse after deployment preview; record actual values only.
