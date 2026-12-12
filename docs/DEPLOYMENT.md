# Deployment and launch checklist

## Vercel deployment

1. Create a GitHub repository for this project and push the current files.
   - Do not commit `node_modules` or `dist`; both are ignored by `.gitignore`.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Use these settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
   - Environment variables: none
   - Node.js version: 22.x recommended (Vite 8 requires Node 20.19+ or 22.12+)
4. Deploy and open the generated preview URL.
5. Add the production domain when it is confirmed, then update the canonical URL and Open Graph URL fields in `index.html`.

No SPA rewrite is required while the site remains a single page. If client-side routes are added later, add a rewrite of all paths to `/index.html`.

## Pre-deployment checks

- [ ] `npm install` completes without errors
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] `npm run preview` shows the production build
- [ ] Browser console has no errors
- [ ] No horizontal scroll at 390px, 768px, and 1440px
- [ ] All section links, buttons, filters, and the project dialog work
- [ ] Email link tested if an email is configured; otherwise the visible TODO remains
- [ ] Social links point to verified public profiles, or remain TODOs
- [ ] All demo projects remain labelled DEMO CONCEPT
- [ ] Any REAL PROJECT entry has owner-approved copy, screenshots, and valid links
- [ ] Title, meta description, Open Graph tags, and favicon are final
- [ ] `public/og-image.svg` replaced with a 1200×630 PNG or JPG
- [ ] No confidential client data is exposed

## Screenshot checklist (3–5 genuine screenshots)

Capture from the actual deployed site, not from design mockups. Keep a consistent browser chrome free frame.

1. **Desktop hero** — 1440×900, top of page, navigation visible.
2. **Featured projects** — 1440×900, cards visible with the DEMO CONCEPT labels and filters.
3. **Project detail** — 1440×900, an opened concept dialog (or a real project once approved).
4. **Mobile home** — 390×844, hero and profile snapshot.
5. **Mobile projects or contact** — 390×844, responsive cards or contact section.

For each screenshot:

- [ ] Screenshot matches the current live deployment
- [ ] No personal or client data is visible unless approved for publication
- [ ] Labels REAL PROJECT / DEMO CONCEPT are readable
- [ ] Browser zoom is 100% and no devtools panel is visible
- [ ] File names are descriptive, e.g. `desktop-hero.png`, `projects-filtered.png`

## Upwork portfolio entry

- [ ] Title describes the actual build, not invented outcomes
- [ ] Description matches only implemented features
- [ ] Up to five skills are selected from genuinely used technologies
- [ ] Screenshots match the deployed site
- [ ] No revenue, accuracy, or client-result claims are included

## Remaining user-provided information

- Confirmed name or professional brand
- Professional email address
- Verified GitHub, LinkedIn, and Upwork URLs
- Confirmed skill list
- One to three real projects with descriptions, screenshots, and public links
- Permission to publish each real project
- Final public domain
