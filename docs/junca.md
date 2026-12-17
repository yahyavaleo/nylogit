# Junca build study

How juncastudio.com is built, read from its live HTML, headers, scripts and crawler files (2026-12-17). Junca is our reference for build practices; the look comes from Sanity (`docs/sanity.md`).

## Stack and delivery

- Astro static site on Cloudflare. Pages are `.astro` components; almost no framework code (2 islands on the homepage, both for media effects). Each component ships its own small vanilla script (`Component.astro` → `<script>`), bundled and hashed by Astro.
- CSS is inlined in `<head>` (one block, about 97 KB raw), scoped per component by Astro, driven by `:root` custom properties (colours, fonts, page width, gutter as `clamp()`, easing curves). No Tailwind, no external stylesheet.
- Fonts self-hosted as woff2, split into latin and latin-ext subsets with `unicode-range`, `font-display: swap`, and the two fonts used above the fold preloaded. Same Geist / Geist Mono we use.
- Hashed assets cached for a year (`public, max-age=31536000, immutable`); HTML `max-age=0, must-revalidate`.
- Astro view transitions and prefetching between pages. Proper 404 status for missing pages.
- Content from Sanity CMS (we don't need a CMS for phase 1).

## Security headers

Set on every response: `Strict-Transport-Security: max-age=31536000`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`.
Missing, and worth adding ourselves: `Content-Security-Policy`, `Permissions-Policy`, HSTS `includeSubDomains`.

## Head and metadata

- `<html lang="en">`, one `<title>` in the form "Brand | What it does", a meta description written as a sentence, canonical URL.
- Icons: `favicon.ico` (32), `favicon.svg`, `apple-touch-icon.png`, `site.webmanifest` (192 and 512 icons, theme colours).
- Open Graph and Twitter cards with a 1200×630 image, `og:locale`, `theme-color`.
- `preconnect` only to origins actually used on the page.

## Structured data (JSON-LD)

One `@graph` per page, linked by `@id`:
- `Organization`: name, alternate name, url, email, telephone, logo (512 px), image, founding date, country, `areaServed`, team size, awards, founders as `Person` (job title, LinkedIn in `sameAs`), `contactPoint` with languages, `sameAs` social profiles, `knowsAbout` list.
- `WebSite` (publisher → organization) and `WebPage` (isPartOf → website).
- `FAQPage` whose questions match a visible FAQ on the page (`<details>`/`<summary>`).
- Inner pages swap `WebPage` for the right type (`ContactPage`) and add a `BreadcrumbList`.

## Crawlers and GEO

- `robots.txt`: allow everything, then explicit `Allow` blocks for AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, meta-externalagent, Bytespider), and the sitemap URL.
- `sitemap-index.xml` (Astro sitemap integration).
- `llms.txt`: a title, a quoted one-paragraph summary, a paragraph on what makes them different with named clients and outcomes, services and markets, then link lists (core pages, services, industries, case studies, articles), each link with a one-line description.
- Copy written to be quoted: plain statements of what they do, for whom, where, with real client names and numbers.

## Page structure and accessibility

- Landmarks: `header`, `nav`, `main`, `section`s, `footer`. One `h1`; each section starts with an `h2`; cards use `h3`.
- Images: Astro `<Picture>` with AVIF and WebP `srcset` at several widths and a `sizes` attribute; `loading="lazy"` and `decoding="async"` below the fold; descriptive `alt` on content images, `alt=""` on decorative ones; logo `<img>` with width and height.
- Video: `muted loop playsinline preload="none"` with a poster, started only when in view.
- Motion respects `prefers-reduced-motion` and is reduced on small screens.

## Contact form

- Plain HTML form that posts to `/api/contact` (a Cloudflare Pages Function), so it works without JavaScript; JavaScript then upgrades it to a fetch.
- Every field has a `<label>`, correct `type` and `autocomplete` (given-name, family-name, email, organization, tel); optional fields marked "Optional"; `required` on the rest.
- Spam protection, three layers:
  - honeypot field `website`, hidden with `aria-hidden` and `tabindex="-1"`;
  - hidden `t` field set to the load time, so the server can reject instant submissions;
  - Cloudflare Turnstile, script loaded only when the user first focuses the form, invisible unless a challenge is needed (`appearance: interaction-only`), test site key on localhost.
- Sending state on the button, errors in an `aria-live="polite"` line with friendly messages and the email address as a fallback; success goes to a thank-you page. The API answers 405 to anything but POST.
- Legal line under the button linking to the privacy policy.

## Analytics

Cloudflare Web Analytics beacon, injected by a small inline script only on the real domain and not for automated browsers (`navigator.webdriver`). No cookies.

## What we take, adapt or skip

- **Take:** Astro static on Cloudflare, `.astro` components with small vanilla scripts, scoped CSS on tokens, self-hosted subset fonts with preload, the caching and security headers, full head metadata, the JSON-LD graph, robots.txt with AI crawlers, sitemap, llms.txt, the contact form setup end to end, Cloudflare Web Analytics, image and video handling, landmarks and heading order.
- **Add (our own judgement):** Content-Security-Policy, Permissions-Policy, HSTS with subdomains; plain static pages for `/privacy-policy` and `/legal-notice`.
- **Skip:** Sanity CMS, the preloader, GSAP text scramble (we use Sanity's word reveal), view transitions (one page for now).
