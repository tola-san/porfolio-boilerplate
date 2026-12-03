
# Project guidelines — Korn Sophanrottany portfolio

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4. Identity, tone and placeholder rules live in `CLAUDE.md`.

## Commands
- `npm run dev`: dev server on http://localhost:3000 (restart after editing `content/profile.md`).
- `npx tsc --noEmit`: type-check. `npm run build`: production build.

## Skills
- `SKILL/interaction-design/SKILL.md`: motion, microinteraction and feedback guidance. Read it before adding or changing animations, hover states, transitions or loading states.
- This project uses CSS transitions plus a few React Bits components. Do not add `framer-motion` (the skill's examples use it) without asking.

## Content
- All site text comes from `content/profile.md`, parsed by `src/lib/content.ts` and re-exported by `src/data/site.ts`. Edit the md file, not the components.
- The md file is read at server start: restart `npm run dev` after editing it.
- Identity text (name, hero, About, education, contact) must be real. Projects, achievements and gallery may be mockups, marked `(mockup)`.
- No fake links: leave `href:`, `repo:`, `github:`, `linkedin:`, `email:` empty until real. Empty values are hidden automatically (no `#` links).
- Never invent metrics, employers or project names. Use `[TODO: ...]` and ask first.

## Structure
- `src/components/layout/`: Header (laptop floating pill), MobileDock (phone glass nav), NavLinks, ThemeToggle, Footer.
- `src/components/sections/`: Hero, About, Skills, Experience (Education), Achievements, Gallery, Projects, Contact.
- `src/components/ui/`: ProjectCard, SpotlightCard, Timeline, Button, Reveal, plus React Bits copies (Galaxy, LogoLoop, GradientText, Masonry).
- `src/lib/tech.tsx`: technology → brand icon/colour map. A card's `--tone` comes from its first recognised tag; add new technologies there.

## Design rules
- Clean, modern, generous whitespace; accent `#f6339a` via CSS vars in `src/app/globals.css`.
- Radius: cards `rounded-xl`, inner images `rounded-lg`, buttons `rounded-2xl`, nav pills fully rounded.
- Keep hover shadows subtle. Images inside cards are inset with `p-2`.
- Fonts: Inter (body), Space Grotesk (headings, `.font-display`).
- Light and dark themes via `[data-theme]`; use theme variables, never hard-coded colours except brand tones.
- Respect `prefers-reduced-motion` (`motion-reduce:` variants) for every animation.
- Motion timing: 100–150ms hover/click feedback, 200–300ms toggles and small transitions, 300–500ms larger transitions. Animate `transform` and `opacity` only.
- Colour tones: cards take a `--tone` CSS variable (from `src/lib/tech.tsx`) and tint borders, glow, icons and tag chips with `color-mix`. Reuse this pattern for new cards.

## Responsive
- Header shows at `lg` and up; below that, MobileDock. Achievements/Gallery nav links are `wideOnly`.
- Gallery uses 2 columns on phones. Verify at 375, 800 and 1024 px.

## Code standards
- Server components by default; add `"use client"` only for state, effects or browser APIs.
- Semantic HTML, accessible names for icon-only buttons, visible focus states, sufficient contrast.
- Remote images need a `remotePatterns` entry in `next.config.ts`.
- Before finishing: `npx tsc --noEmit` and `npm run build`.

## Do / Don't
- Do reuse existing components (`Section`, `Reveal`, `SpotlightCard`, `TechTag`) before writing new ones.
- Do keep changes small and scoped to what was asked; match the surrounding style.
- Don't commit unless asked. Don't edit the `next dev`-managed block at the top of this file.
- Don't hard-code personal data, links or text in components; it belongs in `content/profile.md`.
- Don't leave placeholder `#` links or fake handles in anything the visitor can click, unless the user asked for a mockup (say so in the reply).

## Definition of done
1. Type-check and build pass.
2. Checked in the browser at 375, 800 and 1024 px, in light and dark themes.
3. No console errors; keyboard focus visible; reduced-motion respected.
4. Reply states what changed, what was not verified, and any placeholder left in place.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
