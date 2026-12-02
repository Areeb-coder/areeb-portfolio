# Areeb Khalid — Portfolio Studio

A newly built, Cloudstudio-inspired personal developer portfolio. This is a fresh implementation; it does not depend on the previous `areeb-portfolio` codebase.

## What this version takes from the reference

The live Cloudstudio page is structured as an experience rather than a static résumé: oversized statement-led hero, animated expertise ticker, selectable service/capability panels, an interactive roster, a three-step process, promise/metrics strip, selected work, draggable toolkit, FAQ and a decisive contact close. It explicitly describes its website as a living interface with a mascot. This portfolio adapts those experience patterns to Areeb's work and identity rather than copying Cloudstudio's text, assets or brand.

## Included experience

- **First-visit Scout greeting:** a floating, animated knight-inspired mascot appears with a small welcome prompt; visitors can dismiss it or open the guide.
- **Guided tour:** Scout takes visitors through the hero, capabilities, project lab, process, toolkit, about and contact sections. Each stop scrolls to its destination and provides context.
- **Portfolio Q&A:** a curated local guide answers common questions and provides navigation hints without any API key.
- **Optional OpenRouter mode:** a server-side route sends recent chat messages to an OpenRouter chat-completions endpoint when `OPENROUTER_API_KEY` exists. The secret is never exposed to client-side code. Local answers remain the fallback.
- **Voice toggle:** optional browser text-to-speech; sound is off by default.
- **Knight mini-game:** a small 5×5 knight route puzzle opened by the fixed “Play a move” control.
- **Interactive sections:** capability tabs, project detail modals, FAQ accordion, draggable technology chips, mobile navigation and `Ctrl/Cmd + K` section navigation.
- **Motion & accessibility:** reveal-on-scroll, ambient CSS motion, responsive layouts, keyboard controls, visible focus styles and reduced-motion handling.

## Run locally

Requirements: Node.js 20.9+ (Node 22 recommended) and npm.

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Enable open-ended AI replies (optional)

1. Copy `.env.example` to `.env.local`.
2. Add a private OpenRouter key and optionally choose a model:

```env
OPENROUTER_API_KEY=your_key_here
OPENROUTER_MODEL=openai/gpt-4o-mini
```

3. Restart the dev server.

Do not use `NEXT_PUBLIC_` for the secret. The API route is `/api/assistant`; the key stays on the server. Without a key, Scout still works as a curated portfolio guide. Voice is handled by the browser and does not require a key.

## Personalisation

- Project information and links: `data/portfolio.ts`.
- Guide knowledge: `guideKnowledge` in `data/portfolio.ts`.
- Contact email: set `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local` after deciding which public address to display. It is intentionally unset in the supplied build; GitHub is the public contact route.
- Visual system, breakpoints and motion: `app/globals.css`.
- Page sections and interactions: `components/portfolio-experience.tsx`.

## Project content policy

Project names and public links were taken from the supplied GitHub profile inventory and earlier project context. Project descriptions are intentionally cautious: they do not invent jobs, metrics, model architectures, competition rankings, awards or user counts. Where a repository needs deeper code review, the card points visitors to its source.

## Production build

```powershell
npm run typecheck
npm run build
npm run start
```

Deploy to Vercel only after installing dependencies, running the build and setting the optional environment variables in the Vercel project settings. Do not commit `.env.local`.

## Files

```text
app/
  api/assistant/route.ts   # optional server-side OpenRouter endpoint
  globals.css             # design system, layout, animation and responsive rules
  layout.tsx              # metadata and root layout
  page.tsx                # homepage entry
components/
  portfolio-experience.tsx # page, Scout, walkthrough, project modals and mini-game
 data/
  portfolio.ts            # project records, capabilities and guide knowledge
public/
  scout-mark.svg           # small site icon
.env.example
```
