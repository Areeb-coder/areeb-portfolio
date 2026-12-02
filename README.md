# Areeb Khalid — Developer Portfolio

A dark editorial portfolio with a chess-inspired interactive motif, project case-study list, engineering approach, experiments, education and contact.

## Requirements
- Node.js 20.9 or newer
- npm

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Content updates
- Edit `data/projects.ts` to add, remove, or update project information, repository links, demo links, tags and visual accents.
- Update education and leadership copy in `components/portfolio.tsx` under the About section.
- Update the contact email in `components/portfolio.tsx` (`email` constant).
- Update external social links in the Contact section after verifying the correct profile URLs.

## Design system
- Global tokens, typefaces, colour palette, layout and breakpoints live in `app/globals.css` under `:root`.
- Main composition and reusable visual elements live in `components/portfolio.tsx`.
- Project data and experiment themes live in `data/projects.ts`.

## Deployment
The project is compatible with Vercel. Import the repository or upload the project, use `npm run build` as the build command and leave the output directory at its default. No deployment was performed as part of this work.

## Notes on content accuracy
Project summaries are cautious drafts based on publicly discoverable repository names and the information supplied by the owner. Technical details that were not independently verified are explicitly qualified. Replace or enrich them after confirming implementation-specific facts. No professional experience, awards, GSoC participation, performance statistics or benchmark scores are claimed.
