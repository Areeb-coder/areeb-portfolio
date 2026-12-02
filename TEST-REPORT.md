# Test report

Date: 6 November 2026

## Completed checks

- Confirmed the project files and folder structure are present.
- Ran the global TypeScript compiler in the workspace. It parsed the TS/TSX sources but reported unresolved Next.js, React, Lucide and Node type packages because dependency installation did not complete.
- Attempted `npm install --no-audit --no-fund`; the package installation timed out in this environment and did not produce `node_modules`.
- Reviewed the source-level route map: `#top`, `#capabilities`, `#crew`, `#process`, `#lab`, `#toolkit`, `#about`, `#faq`, and `#contact` exist; header/footer navigation and the Scout tour target valid section IDs.
- Confirmed external project links are formed from the public GitHub profile, with known live demos only for KnightForge and NewsTrace.
- Added responsive CSS for desktop, tablet/mobile breakpoints and `prefers-reduced-motion`.

## Not yet verified

- `npm run typecheck` with installed project dependencies.
- `npm run build` / production build.
- Browser rendering, exact viewport layout, animation smoothness and keyboard interaction tests.
- Lighthouse / Core Web Vitals scores.
- OpenRouter replies with a real API key.
- Voice playback in an actual browser.

No Lighthouse score, deployment result or passing production build is claimed. After `npm install` on a machine with working npm registry access, run `npm run typecheck` and `npm run build`, then test desktop and mobile in a browser.
