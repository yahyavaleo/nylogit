# NY Logit

The website of NY Logit, at nylogit.com: one page with our services, products, FAQ and contact form, plus the
privacy policy and legal notice. Built with Astro as a static site on Cloudflare Pages.

## Installation

Requires Node.js 22.23 or newer.

```bash
git clone git@github.com:yahyavaleo/nylogit.git
cd nylogit
npm install
cp .env.example .env
npm run dev
```

The site runs at `http://localhost:3000` and reloads as files change. The contact form only sends from the deployed
site: `npm run dev` doesn't run the Cloudflare function behind it.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves `dist/` to check the build |
| `npm run check` | Type and template checks |

## Contact form

The form posts to `functions/api/contact.ts`, a Cloudflare Pages Function. It checks a honeypot field, the time
taken to fill the form and Cloudflare Turnstile, then sends the message through Resend to contact@nylogit.com,
with the sender as reply-to. It reads three secrets, set on the Pages project (`npx wrangler pages secret put
NAME --project-name nylogit`) and listed in `.env.example`:

| Secret | What it is |
|---|---|
| `CONTACT_FROM` | Sender address on the domain verified in Resend, e.g. `nylogit <form@nylogit.com>` |
| `RESEND_API_KEY` | Resend API key with sending access |
| `TURNSTILE_SECRET_KEY` | Turnstile secret key; the public site key is in `src/content/contact.ts` |

## Deployment

Every push to `main` runs the checks, builds the site and publishes `dist/` and `functions/` to Cloudflare Pages
(the `nylogit` project), which serves it at nylogit.com. Other branches and pull requests run the checks only. The
workflows use the repository's `CLOUDFLARE_API_TOKEN` secret (permission: Cloudflare Pages, Edit) and
`CLOUDFLARE_ACCOUNT_ID` variable. Cloudflare Web Analytics is turned on in the Pages project, with no cookies.

## Project structure

```
assets/            Brand files: logos, wordmark, banner
docs/              design.md (what we decided), build.md (how it's built), sanity.md and junca.md (references)
functions/api/     contact.ts, the contact form's Pages Function
public/            Served as they are: icons, manifest, social image, robots.txt, llms.txt, _headers
src/assets/        Images Astro optimises: client and tool logos, product images, social icons
src/components/    One file or folder per section: nav, hero, services, products, faq, contact, footer, legal
src/content/       Site copy and data as typed constants
src/layouts/       base.astro: head, metadata, structured data
src/pages/         Home, privacy policy, legal notice, 404, sitemap
src/scripts/       Shared scripts: grid effect, showcase ticker, scaling, cursor trail
src/styles/        Theme tokens and global styles
```

## License

Proprietary and confidential. © 2026 NY Logit. All rights reserved.
