# Korn Sophanrottany — Portfolio

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Restart the dev server after editing `content/profile.md`; it is read at startup.

## Content

All site text (name, hero, About, education, achievements, gallery, projects, contact) lives in [`content/profile.md`](content/profile.md), parsed by `src/lib/content.ts` and re-exported from `src/data/site.ts`. Empty link fields (`github:`, `linkedin:`, `email:`, project `href:`/`repo:`) are hidden automatically.

## Structure

```
content/profile.md     single source of truth for site text
src/
  app/                 routes, layout, global styles, favicon
  components/
    layout/            Header, MobileDock, NavLinks, ThemeToggle, Footer
    sections/          Hero, About, Skills, Experience, Achievements, Gallery, Projects, Contact
    ui/                primitives + React Bits components
  data/site.ts         exports content for components
  lib/                 content parser, tech icon/colour map, helpers
  types/               shared TypeScript types
SKILLS/                reference skill docs (interaction design)
```

## External components — React Bits

Components copied from [React Bits](https://www.reactbits.dev/) (JS + CSS variants, with hand-written `.d.ts` typings). **5 components selected, 4 in use:**

| Component | Used in | Purpose |
| --- | --- | --- |
| [Galaxy](https://www.reactbits.dev/backgrounds/galaxy) | `HeroGalaxy.tsx` (Hero) | Animated galaxy background |
| [Gradient Text](https://www.reactbits.dev/text-animations/gradient-text) | `Header.tsx` | Slow-looping gradient name logo |
| [Logo Loop](https://www.reactbits.dev/animations/logo-loop) | `Skills.tsx` | Scrolling tech-icon strip |
| [Masonry](https://www.reactbits.dev/components/masonry) | `GalleryGrid.tsx` | Animated gallery layout |
| [Dock](https://www.reactbits.dev/components/dock) | not used | Copied earlier, replaced by the custom `MobileDock`; safe to delete |

Files live in `src/components/ui/<Name>/`.

## Other libraries

| Library | Use |
| --- | --- |
| [react-icons](https://react-icons.github.io/react-icons/) | Font Awesome and Simple Icons (tech logos, nav, socials) |
| [@hugeicons](https://hugeicons.com/) (`react`, `core-free-icons`) | Icons required by Masonry |
| [Unsplash](https://unsplash.com/) | Mockup images (allowed in `next.config.ts` `remotePatterns`) |
| Inter, Space Grotesk (`next/font/google`) | Typography |

## Scripts

- `npm run dev`: development server
- `npm run build`: production build
- `npx tsc --noEmit`: type-check
