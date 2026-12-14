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

`npm run build` also prerenders the page: it runs a client build, an SSR build, and injects the markup into `dist/index.html`. No extra Vercel configuration is required.

## Custom domain

1. In Vercel, open **Project → Settings → Domains** and add the domain, then follow the DNS instructions.
2. Update these URLs in `index.html`: `canonical`, `og:url`, `og:image`, `twitter:image`, and the JSON-LD `@id`, `url`, and `image` values.
3. Update the sitemap URL in `public/robots.txt` and `public/sitemap.xml`.
4. Redeploy, then submit `/sitemap.xml` in Google Search Console.

## Analytics

Vercel Web Analytics is wired through `inject()` in `src/main.tsx` (production only). Enable **Web Analytics** in the Vercel project dashboard; no environment variables are needed. For privacy-focused alternatives, replace the `inject()` call with the vendor's snippet.

No SPA rewrite is required while the site remains a single page. If client-side routes are added later, add a rewrite of all paths to `/index.html`.

## Pre-deployment checks

- [ ] `npm install` completes without errors
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] `dist/index.html` contains prerendered page text (view source, not just the JS bundle)
- [ ] `npm run preview` shows the production build
- [ ] Browser console has no errors
- [ ] No horizontal scroll at 390px, 768px, and 1440px
- [ ] All section links, buttons, filters, and the project dialog work
- [ ] Email `mailto:` link and copy button work
- [ ] Social links point to verified public profiles, or remain TODOs
- [ ] Every project is correctly labelled REAL PROJECT or DEMO CONCEPT
- [ ] Any REAL PROJECT entry has owner-approved copy, screenshots, and valid links
- [ ] Title, meta description, Open Graph tags, canonical URL, and JSON-LD are final
- [ ] `public/og-image.png` is a current 1200×630 social preview
- [ ] `robots.txt` and `sitemap.xml` point at the production domain
- [ ] No confidential client data is exposed

## Screenshot checklist (3–5 genuine screenshots)

Capture from the actual deployed site, not from design mockups. Keep a consistent browser chrome free frame.

1. **Desktop hero** — 1440×900, top of page, navigation visible.
2. **Featured projects** — 1440×900, cards visible with the REAL PROJECT / DEMO CONCEPT labels and filters.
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

- LinkedIn URL (GitHub is already set in `src/data/profile.ts`)
- CV PDF, then set `cvUrl` to `/cv.pdf` (currently shows "CV available on request")
- Optional profile photo, then set `avatarUrl` (currently falls back to PK initials)
- Availability, languages, experience, and education strings, if they should be shown
- Confirmed skill list
- Project GitHub / live demo links and any approved metrics
- Final public domain (update canonical, OG, JSON-LD, robots, and sitemap if it changes)
