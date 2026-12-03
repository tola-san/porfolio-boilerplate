# Portfolio Boilerplate

Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
src/
  app/                 routes, layout, global styles
  components/
    layout/            Header, Footer
    sections/          Hero, About, Projects, Contact
    ui/                reusable primitives (Button, Section, ProjectCard)
  data/site.ts         ALL your content: name, links, skills, projects
  lib/                 helpers
  types/               shared TypeScript types
public/                static assets
```

Edit `src/data/site.ts` to make it yours.
