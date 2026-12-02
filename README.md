# Areeb Khalid — Personal Developer Portfolio

A responsive, Cloud Studio–informed personal portfolio for Areeb Khalid. It translates the reference site's confident editorial typography, acid-lime/near-black palette, moving discipline ticker, service selector, product-style project wall, process cards, FAQ accordion and direct contact finish into a personal engineering portfolio. It does not reuse Cloud Studio branding, copy, illustrations or assets.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm start
```

## Update content
- Edit `data/projects.ts` to update project summaries, repository URLs, demo URLs, tags, accent colours and visual marks.
- Edit `components/portfolio.tsx` to update capability copy, approach, education, leadership, FAQs, contact email and social links.
- Edit `app/globals.css` for colour, typography, spacing, breakpoints, motion and component styling.
- Edit `app/layout.tsx` for metadata and SEO information.

## Design notes
See `DESIGN-NOTES.md` for the Cloud Studio reference analysis and adaptation choices.

## Deployment
The project is configured for a standard Next.js deployment (including Vercel). No remote repository changes or deployment were made.

## Content accuracy
Project summaries are conservative drafts based on the public repositories and previously supplied profile context. Check each repository before adding detailed architecture, model names, measured performance, user counts, awards or competition results. No unsupported metrics are presented.
