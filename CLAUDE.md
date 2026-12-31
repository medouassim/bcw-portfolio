# Better Call Wassim (BCW) portfolio

One-page site whose job is to get Wassim paid web work. The one action: tap "Chat on WhatsApp".
Full details: `PORTFOLIO_BRIEF.md`. Read the relevant section before each step.

## How to work
- **One step at a time.** Do ONE step of the build plan (brief, section 10), then stop and wait.
- Wassim is relearning to code: keep changes small, explain briefly what changed and why.
- After each working step: `npm run build`, commit with a clear message, push.
- Do not add sections, libraries or effects that are not in the brief. Extras go to the v2 backlog.
- Never invent facts, results or links. Leave a TODO, and ask about anything marked TO DECIDE / TO CONFIRM.

## Stack
React + Vite, Tailwind v4 (tokens in `src/index.css`), GSAP + ScrollTrigger. No backend.
`lenis` is installed but unused; no smooth scrolling in v1.
Commands: `npm run dev`, `npm run build`, `npm run preview`.

## Structure
- `src/App.jsx`: language detection + toggle, section order
- `src/components/`: one file per section
- `src/data/translations.js`: ALL text (EN + FR) and contact links
- `src/index.css`: color and font tokens
- `public/images/`: WebP images; do not rename without asking

## Code rules
- Never hardcode text in components; add it to `translations.js` in EN and FR.
- Use tokens, not raw hex: `ink` (background), `paper` (text), `accent` (fills, borders, large text), `accent-light` (small text, links).
- Fonts: Bricolage Grotesque for headlines (`font-display`), Space Grotesk for body. No yellow, no pure black.
- Use `ms-/me-/ps-/pe-/text-start`, not left/right classes (Arabic RTL comes in v2).
- Everything must work without animation: respect `prefers-reduced-motion`; no parallax under 768px.
- Images need `alt`, `width`, `height` and `loading="lazy"` (except the hero image). `avatar-cutout.webp` is not used in v1.
- Buttons at least 44px tall; no horizontal scroll.
