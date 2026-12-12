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
├─ main.tsx
└─ index.css
```

Editable content lives in `src/data/`. Do not hardcode profile or project copy inside components.

## Content policy

- AI development and sports betting systems are presented as two peer areas, each with the same level of detail.
- The AI section covers applications, automation, model/API integration, evaluation, and guardrails.
- The sports betting section covers surebet/valuebet scanners, tipster auto-betting bots across multiple betting sites, authorized sportsbook and Bet365 API integration, AI match research, and odds comparison.
- Every project is typed as `real` or `demo` and labelled **REAL PROJECT** or **DEMO CONCEPT**.
- Demo concepts are illustrative only. They are not presented as client work, delivered products, or verified results.
- No invented names, emails, years of experience, client names, revenue, metrics, testimonials, or repository links.
- Sports betting work is described as software, odds analysis, automation, and monitoring. No profit, outcome, or accuracy guarantees; no unauthorized API access or platform-control bypassing.
- Empty or unverified destinations are shown as visible TODO text, never as working links.

## Before launch

Replace the placeholders in `src/data/`:

1. `profile.ts` — confirmed display name, email, location, availability, and verified social URLs.
2. `skills.ts` — technologies you can genuinely use. No percentages or invented years.
3. `projects.ts` — replace demo concepts with approved real project entries, verified links, and screenshots.
4. `index.html` — title, description, Open Graph copy, site name, and canonical URL when the domain is known.
5. `public/og-image.svg` — replace with a 1200×630 PNG/JPG for reliable social previews.

Use `docs/CONTENT-CHECKLIST.md` for the full content review. Deployment is documented in `docs/DEPLOYMENT.md`.

## Verification

- `npm run build` and `npm run lint` pass.
- Layout checked at 390px, 768px, and 1440px with no horizontal overflow.
- Project filters, project detail dialog, Escape-to-close, keyboard focus, and mobile navigation verified in a headless Chrome session.
- No console errors or failed network requests were observed.
