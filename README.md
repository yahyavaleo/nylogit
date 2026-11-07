# NY Logit

**Complex ideas. Elegantly built.**

The website of NY Logit, at nylogit.com: who we are, the work we've shipped, and how to reach our offices in Dubai,
London and Lahore. One page for now, built from separate sections so it can grow into more pages.

![The opening of nylogit.com](assets/home.png)

## Contents

- [Sections](#sections)
- [Installation](#installation)
- [Editing](#editing)
- [Deployment](#deployment)
- [Project structure](#project-structure)
- [License](#license)

## Sections

- **Hero:** what we do in two lines, and the way to our work and to contact.
- **Our team:** who we are and four things that set us apart.
- **Our work:** Sales AI, our live product, shown in screenshots, then the areas we build in.
- **Our working motto:** Think. Done., and the three steps behind it.
- **Contact:** each office with its address, and a WhatsApp link.

## Installation

Requires Node.js 22+.

```bash
git clone git@github.com:yahyavaleo/nylogit.git
cd nylogit
npm install
npm run dev
```

The site runs on port 3001, at `http://localhost:3001`.

## Editing

All the words, offices and products are in `content/site.ts`; the components only lay them out. A new office or
product is a new entry there. The screenshots of our work are in `public/work`, and the icon is `app/icon.svg` (the
browser tab), `app/apple-icon.png` and `public/logo.svg` (the header).

## Deployment

The site is static: `npm run build` writes it to `out/`. Every push to `main` runs the checks, builds the site and
publishes it to Cloudflare Pages (the `nylogit` project), which serves it at nylogit.com. Other branches and pull
requests run the checks only. The workflows use the repository's `CLOUDFLARE_API_TOKEN` secret (permission: Cloudflare
Pages, Edit) and `CLOUDFLARE_ACCOUNT_ID` variable.

## Project structure

```
app/          The page, its layout, styles and icons
components/   One component per section, and the shared pieces
content/      Everything the site says
public/       The logo and the screenshots of our work
```

## License

Proprietary and confidential. © 2026 NY Logit. All rights reserved.
