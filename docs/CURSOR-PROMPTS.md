# Cursor Agent prompts — copy and paste one at a time

## Prompt 1 — Inspect and initialize

```text
Read docs/CURSOR-PLAN.md and .cursor/rules/portfolio.mdc first.
Inspect the current repository before changing anything.
If this repository is empty, initialize a React + TypeScript + Vite app and configure Tailwind CSS and lucide-react.
Create the folder structure described in the plan.
Do not invent personal details or project claims. Keep unknown profile values as TODO placeholders.
Run the app and production build. Report files created and any setup issues.
Do not implement later phases yet.
```

## Prompt 2 — Design system and shell

```text
Implement only Phase 2 from docs/CURSOR-PLAN.md.
Create the premium dark design tokens and reusable Container, Navbar, Footer, Button, and Badge components.
Use restrained navy/black surfaces with electric-blue accents, clear typography, subtle borders, and responsive spacing.
Make the mobile navigation accessible by keyboard and touch.
Do not add fake profile data. Run the build and report changed files.
```

## Prompt 3 — Main content sections

```text
Implement only Phase 3 from docs/CURSOR-PLAN.md.
Build Hero, About, Services, and Skills sections using reusable components.
Store all text and lists in src/data/ rather than hardcoding content inside section components.
Use neutral TODO placeholders for unknown name, email, links, and skills.
Do not invent years of experience, client results, or proficiency levels.
Ensure CTA links work and layout is responsive. Run the build.
```

## Prompt 4 — Projects and case studies

```text
Implement only Phase 4 from docs/CURSOR-PLAN.md.
Create typed project data and responsive project cards with category filters and an accessible detail view.
Each project must have a type field: real or demo. Display clear REAL PROJECT or DEMO CONCEPT labels.
Use illustrative demo entries only when labelled as concepts. Do not invent completed client work, results, repositories, or live URLs.
Do not show empty or dead links. Run the build and test each filter.
```

## Prompt 5 — Contact and metadata

```text
Implement only Phase 5 from docs/CURSOR-PLAN.md.
Add contact CTA using the confirmed email only; if no email is provided, retain a visible TODO placeholder and do not create a fake address.
Add page title, meta description, Open Graph tags, and favicon.
Do not create a form that pretends to submit without a backend.
Run the production build and report remaining placeholders.
```

## Prompt 6 — QA and deployment readiness

```text
Perform Phase 6 and Phase 7 readiness checks from docs/CURSOR-PLAN.md.
Inspect the whole site at mobile, tablet, and desktop breakpoints.
Check keyboard navigation, contrast, overflow, console/build errors, all buttons, filters, and links.
Run npm run build and fix issues you can reproduce.
Prepare a deployment README for Vercel and a checklist for capturing 3-5 genuine screenshots.
Do not claim deployment has happened unless it has actually been completed.
Return a concise QA report and list all user-provided information still needed.
```
