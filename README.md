# Premium Dark Developer Portfolio

A restrained dark portfolio for AI development and sports betting systems, built with React, TypeScript, Vite, and Tailwind CSS.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Lucide React icons

## Scripts

```bash
npm install
npm run dev       # local development server
npm run build     # type-check and production build
npm run preview   # preview the production build
npm run lint      # oxlint
npm run typecheck # TypeScript project check
```

## Rendering

`npm run build` runs three steps: the client build, an SSR build of `src/entry-server.tsx`, and `scripts/prerender.mjs`, which injects the rendered markup into `dist/index.html`. The client hydrates that markup, so crawlers receive the full page content without executing JavaScript.

## Structure

```text
src/
├─ components/
│  ├─ layout/    # Container, Navbar, Footer
│  ├─ sections/  # Hero, About, Services, AIDevelopment, SportsData, Skills, Projects, Contact
│  └─ ui/        # Button, Badge, SectionHeading, ProjectCard, ProjectDetail
├─ data/         # profile, services, skills, projects
├─ hooks/        # active-section scroll spy
├─ lib/          # small utilities
├─ types/        # portfolio data types
├─ App.tsx
├─ entry-server.tsx  # SSR entry used for prerendering
├─ main.tsx
└─ index.css
scripts/
└─ prerender.mjs  # injects SSR markup into dist/index.html
```

Editable content lives in `src/data/`. Do not hardcode profile or project copy inside components.

## Content policy

- AI development and sports betting systems are presented as two peer areas, each with the same level of detail.
- The AI section covers applications, automation, model/API integration, evaluation, and guardrails.
- The sports betting section covers three systems: AI sports prediction and valuebet engine, automated multi-bookmaker betting bot, and live odds data collection.
- Every project is typed as `real` or `demo` and labelled **REAL PROJECT** or **DEMO CONCEPT**.
- Demo concepts are illustrative only. They are not presented as client work, delivered products, or verified results.
- No invented names, emails, years of experience, client names, revenue, metrics, testimonials, or repository links.
- Sports betting work is described as software, odds analysis, automation, and monitoring.
- Empty or unverified destinations are shown as visible TODO text, never as working links.

## Before launch

Replace the placeholders in `src/data/`:

1. `profile.ts` — confirmed display name, email, location, availability, languages, experience, education, avatar, CV, and verified social URLs.
2. `skills.ts` — technologies you can genuinely use. No percentages or invented years.
3. `projects.ts` — replace demo concepts with approved real project entries, verified links, and screenshots.
4. `index.html` — title, description, Open Graph copy, JSON-LD, and canonical URL (currently `https://ryong-site.vercel.app/`).
5. `public/og-image.png` — 1200×630 social preview (regenerate from `og-image.svg` if the copy changes).
6. `public/robots.txt` and `public/sitemap.xml` — update the sitemap URL if the domain changes.

Use `docs/CONTENT-CHECKLIST.md` for the full content review. Deployment is documented in `docs/DEPLOYMENT.md`.

## Verification

- `npm run build` and `npm run lint` pass.
- Layout checked at 390px, 768px, and 1440px with no horizontal overflow.
- Project filters, project detail dialog, Escape-to-close, keyboard focus, and mobile navigation verified in a headless Chrome session.
- No console errors or failed network requests were observed.
