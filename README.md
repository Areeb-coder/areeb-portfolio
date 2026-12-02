# Areeb Khalid — Portfolio

A research-led personal portfolio built with Next.js App Router, React, TypeScript, and custom CSS. The design direction combines editorial typography, restrained system diagrams, chess-inspired geometry, and a lightweight interactive terminal.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Structure

```text
app/
  globals.css       Design system and responsive styles
  layout.tsx        Metadata and document shell
  page.tsx          Main route
components/
  Portfolio.tsx     Interactive portfolio experience and project dialog
 data/
  projects.ts       Editable projects, project facts, and skills
public/             Static assets (add verified screenshots here)
```

## Updating content

Edit `data/projects.ts` to add or change projects, summaries, links, facts, and stack tags. The project presentation is data-driven. Update `skills` in the same file to adjust the technology groups.

In `components/Portfolio.tsx`, update:
- `nav` for navigation labels and sections.
- About / education / leadership copy in the About section.
- Social links in the Contact section.
- The temporary `hello@example.com` contact email and `ADD_YOUR_EMAIL` clipboard value with a public email address before publishing.

## Design system

The design tokens are at the top of `app/globals.css`:
- Paper background: warm neutral.
- Ink: near-black green.
- Accent palette: muted chartreuse, violet, clay, and blue, applied per project.
- Type: Manrope / DM Sans with DM Mono metadata and Playfair Display italic emphasis.

Fonts are currently loaded from Google Fonts. For a fully self-hosted deployment, download and self-host appropriately licensed WOFF2 files and update the CSS.

## Interaction notes

- Responsive sticky navigation with a compact mobile menu.
- Project cards open accessible detail dialogs; Escape and backdrop click close the dialog.
- A local terminal accepts `help`, `about`, `work`, `lab`, `stack`, `contact`, `github`, and `clear`.
- Respect for `prefers-reduced-motion` is built into the stylesheet.

## Deployment

The project is prepared for Vercel or another Node.js host. Import the repository, use `npm install` as the install command and `npm run build` as the build command. No environment variables are needed for the current static portfolio. Add a verified contact email before publishing.

## Content verification notes

Project descriptions are grounded in the public repository READMEs currently available. KnightForge's README explicitly states that no verified Elo is published; no playing-strength rating is claimed here. LORELINE optional AI narration requires an API key and is not represented as a live feature of this portfolio. The NewsTrace and WhatsApp Summarizer project notes are deliberately concise where repository evidence was limited.

## Status

This is a complete initial frontend implementation. It has not been deployed, and no GitHub changes have been pushed. Run the test/build commands locally before production release.
