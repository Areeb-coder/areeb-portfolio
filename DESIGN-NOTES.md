# Design notes

## Creative direction: The Engineering Fieldbook

Three directions were considered:
1. A spatial 3D playground — visually memorable, but expensive to load, harder to use on mobile, and too close to the recognisable Bruno Simon interaction pattern.
2. A simulated developer desktop — a playful navigation metaphor, but adds interaction friction before a visitor sees the work.
3. An editorial engineering fieldbook — large typographic statements, an interactive chess motif, structured project entries, a restrained lime accent, and concise technical context.

Direction 3 was selected because it feels distinctive while keeping content immediately scannable and the implementation lightweight.

## Reference principles translated into original work

- Bruno Simon: playful, spatial interaction as a way to make browsing memorable; the portfolio uses a much lighter chessboard motif instead of recreating a 3D driving world.
- Paco Coursey: command-driven navigation and keyboard-first shortcuts; this site includes a small Cmd/Ctrl+K quick navigator.
- Rauno Freiberg: restraint and attention to interaction details.
- Anthony Fu: project-first information architecture with a clear path to source repositories.
- Maggie Appleton: curiosity-led explorations rather than inflated resume-style claims.
- Josh Comeau: explanatory copy and emphasis on useful, accessible interactions.
- Amelia Wattenberger: data-inspired visual structure; this site uses a grid and coordinate language rather than decorative charts.

These are design influences, not claims that the listed portfolios' underlying implementations were cloned or directly audited in full.

## System
- Canvas: near-black olive (#10110f)
- Primary accent: lime (#d5f36a)
- Editorial contrast surface: pale sage (#dce2ce)
- Display: Manrope; body: DM Sans; metadata: DM Mono
- Motion: short transitions, native smooth anchors, no scroll hijacking
- Responsive: 1000px and 720px layout adjustments plus narrow-phone refinements
- Reduced motion: honours `prefers-reduced-motion`

## Signature interaction

An interactive chessboard motif offers square selection and a simple move-sequence control. The Cmd/Ctrl+K navigation palette is the secondary utility interaction.

## Architecture

Next.js App Router, TypeScript, CSS tokens, modular project data, one interactive client composition and Lucide icons. No WebGL, Three.js, animation library or backend is required for this first version.
