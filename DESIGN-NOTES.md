# Design and interaction notes — Areeb Portfolio Studio

## Reference audit: Cloudstudio

The accessible live homepage at `https://cloudstudio.es/` communicates a deliberate sequence:

1. A compact wordmark/navigation, a tiny positioning line and an oversized headline.
2. A highly visible call-to-action paired with concise explanatory copy.
3. A continuously moving strip of capabilities/technologies.
4. A “What we do” introduction followed by three selectable capability buckets, each with its own visual demo.
5. A “digital workforce” roster that invites visitors to click through individual staff profiles.
6. A three-step “How we work” section.
7. A short promise/positioning section and KPI strip.
8. Selected projects presented as individual products.
9. A draggable toolkit strip.
10. An accordion FAQ, contact close and persistent call-to-action.

The live page's own copy calls out a mascot in the web/apps section. Its visual identity is strongly typographic and high-contrast; the publicly indexed preview shows a pale yellow hero, oversized dark display typography, sparse navigation and compact fixed controls. The public text snapshot does not describe the mascot's exact animation states, timing or onboarding sequence. An attempted live-browser click-through could not start because the connected browser automation wallet reported a negative balance. Accordingly, this implementation recreates the observable content architecture and makes an original assistant design, rather than claiming to have copied unseen implementation details.

## What changes for Areeb

- The hero becomes a first-person engineering statement: “I build things that think.”
- The three studio categories become **Intelligence**, **Products** and **Experiences**.
- The roster becomes a **Lab Crew** made from actual projects, not fictional AI employees.
- The project wall is based on public repository links and supplied context.
- The process steps describe a personal engineering loop: define, design, iterate.
- The metrics are limited to defensible profile facts (B.Tech year, selected project count, areas of focus, club role). No made-up usage/performance statistics appear.
- The main accent is lemon-yellow/chartreuse with near-black, chalk and muted olive surfaces; typography, layout rhythm, section choreography, product visualisations and assistant behaviour carry the reference influence.

## Scout — original mascot and guide

Scout is a small original knight-inspired robot built as inline SVG and CSS, not a copied Cloudstudio asset. It has idle, hello, thinking and speaking states. On a first session it presents a dismissible welcome card; opening it reveals the guide panel. The visitor can:

- Start a seven-stop walkthrough that scrolls to and explains the sections.
- Ask about projects, skills, education, club leadership or contact.
- Use suggested questions.
- Enable browser voice output, which is off by default.
- Enable optional open-ended answers by configuring a server-side OpenRouter key.

Without a provider key, Scout answers from a curated, local portfolio knowledge base. This mode is deterministic and does not claim to be a connected generative AI. When configured, the Next.js API route calls OpenRouter server-side and falls back to curated answers if the API is unavailable.

## Further implementation choices

- CSS-generated project mockups avoid unlicensed imagery and avoid pretending to show real product screenshots.
- The 5×5 knight side-quest is an actual small interaction, not a fake visual toggle.
- The toolkit tags use native drag behaviour and horizontal wrapping on smaller screens.
- All navigation links map to real section IDs; repo/demo links are explicitly sourced.
- Reduced-motion preferences turn off nonessential looping/reveal motion.
