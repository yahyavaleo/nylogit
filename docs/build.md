# Build plan

How the site in `docs/design.md` gets built. Look from Sanity (`docs/sanity.md`), practices from Junca (`docs/junca.md`).

## Approach

- Astro static site on Cloudflare Pages. `.astro` components with scoped styles and small vanilla scripts; no UI framework.
- Plain CSS: theme tokens on `:root[data-theme]`, everything else scoped to its component.
- Sizes follow Sanity: fixed type and control sizes (13px mono labels, 35px buttons, 67px bar, 24px page margin), not scaled with the window. Artboard measurements (`--u`, one artboard pixel) are true size from 1440 up and shrink down to 1024; layouts widen up to 1920, then centre. Below 1024 there is one mobile layout. Each section is built with its mobile version in the same step.
- Fonts (Geist, Geist Mono) through Astro's font API: downloaded at build time, served from our domain, subset, preloaded.
- Every effect checks `prefers-reduced-motion`; pointer effects only run on devices with hover.
- One step at a time. Each step ends with a "how to check" list, and the next starts after the user's OK.

## Folder structure

```
assets/              The user's brand files (stay as they are)
docs/                design.md, build.md, sanity.md, junca.md
functions/api/       contact.ts (Cloudflare Pages Function)
public/              Icons, manifest, social image, _headers
src/
  assets/            Images Astro optimises: client logos, canyon crops, industry pictures
  components/        One folder or file per section: nav/, hero, strip, industries, services/, products, enterprise, stack, faq, contact, footer/
  components/ui/     Shared pieces: button, tooltip, theme switch
  content/           Site copy and data as typed constants: services, products, faq, links, company
  layouts/           base.astro (head, metadata, JSON-LD, theme script)
  pages/             index, privacy-policy, legal-notice, 404, llms.txt, robots.txt
  scripts/           grid, trail, reveal, tabs
  styles/            tokens.css, global.css
```

## Steps

1. **Foundation:** clean the repo, folder structure, fonts, theme tokens (dark and light), base layout with the no-flash theme script, the dashed grid background with its cursor effect, the theme switch.
2. **Navbar:** desktop bar, Services and Industries panels with the card, Studio tooltip, solid on scroll; mobile menu sheet with sub-panels.
3. **Hero and logo strip.**
4. **Industries:** three cards with pixel pictures.
5. **Service blocks:** layout and copy, then the five showcases ported from the design canvas, one at a time.
6. **Products:** sticky sidebar, scrolling products, constant image, rotating tabs.
7. **Enterprise and tech stack.**
8. **FAQ.**
9. **Contact form:** form, `/api/contact` with Turnstile, honeypot and time trap, email through Resend.
10. **Footer:** Substack link, columns, legal column, contact widget, social icons, copyright, theme switch.
11. **Legal pages:** privacy policy and legal notice.
12. **Search and AI:** JSON-LD graph, robots.txt, sitemap, llms.txt, social image, icon set and manifest, security headers, 404 page, Cloudflare Web Analytics.
13. **Finish:** performance and accessibility pass, delete `assets/design/`, update the README.

## Cleanup

Deleted in step 1: `public/work/`, `src/content/site.ts` (old site copy), `dist/`, `.astro/`. Rebuilt: `public/logo.svg`, `public/favicon.svg`, `src/styles/global.css`, `src/pages/index.astro`. Deleted in step 13: `assets/design/`.
