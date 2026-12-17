# nylogit.com design

Decisions for the redesign, agreed section by section (2026-12-16 to 2026-12-17). Copy here is final unless marked open.

## Approach

- **Design reference:** sanity.io. We copy its look closely: background grid, dashed cell borders, mono labels, animations, hover effects, light/dark/system themes with the switcher in the footer. Sanity's copy is only an example of form, never a model: nylogit is not a SaaS.
- **Implementation reference:** juncastudio.com. Astro static on Cloudflare, plain CSS tokens and scoped component styles, self-hosted fonts, JSON-LD, llms.txt, AI-crawler-friendly robots.txt, contact Pages Function with Turnstile, honeypot and time trap. To be studied in depth before building.
- **Phase 1:** one continuous page. Navbar links scroll to sections. Plus two plain text pages: `/privacy-policy` and `/legal-notice`. Service, project and article pages come later.
- **Fonts:** Geist and Geist Mono.
- **Brand red:** #ED3327, used everywhere (logo, favicon, `--brand` token).

## Writing rules

- Plain, natural sentences. Avoid the specific phrases the user rejected ("one workspace", "in one place", "before anyone opens their inbox"). Approved copy stays as approved; don't flag it again.
- Imposing, confident wording, like Junca's.
- Don't use "The" as the first word of a heading.
- Write words in full: "representatives", "advertisement".
- Only true claims. No invented stats, certifications or client names.

## Page order

1. Navbar
2. Hero
3. Logo strip
4. Industries
5. Service blocks (five)
6. Products
7. Enterprise
8. Tech stack
9. Contact form
10. Footer

## Navbar

`logo | Services ▾  Industries ▾  Projects  Studio  Articles | Contact  [Start building]`

- Dropdowns only on Services and Industries: full-width dark panel, large item names stacked in one column, featured card on the right. The card has a headline with one red word, a short line, an outlined pill (rename from START A PROJECT to START BUILDING) and an upward dot-arrow texture. The whole card is clickable; on hover the pill turns white.
- Design artifact: https://claude.ai/artifact/H5qR9mQEdSkk6qHgCgvWYw (buttons renamed to START BUILDING, 2026-12-17).
- **Bar:** 64px tall, 40px side padding, Geist Mono 13px uppercase, letter-spacing 0.04em. Logo mark (26px, red square with the white arrow mark) on the left, then the links with 4px gaps; links are white (Sanity's ghost buttons) and get a dark pill (bg-dim) on hover and while their panel is open. Contact is a plain link; Start building is a 35px red pill with black text that turns inverse (white in dark theme) with red text on hover, instantly, like Sanity's brand button. Sizes follow Sanity: 67px bar, 32px logo, 13px mono labels, 35px buttons, 24px dropdown items.
- **Panel:** opens on hover over Services or Industries, closes when the pointer leaves the bar or moves to another link. Left: item names at 24px, underlined on hover like Sanity. Right: a 600×320 card (#141414, 6px radius) linking to the contact form.
- **Services card:** "Go to market" / red-highlighted "faster" (46px), line "Software and automation for brands going to market."
- **Industries card:** "Built for" / red-highlighted "real operations", line "Trade, logistics, finance, recruitment and telecom."
- **Card texture:** a dot grid forming an upward arrow towards the top right, in four brightnesses; a few dots on the arrow light up at random every 0.7s (still for reduced motion). START BUILDING pill bottom left; on card hover it turns white.

## Hero

- **Bar above the headline** (mono strip, grey "LEARN MORE →" kept): `"$30k in 7 months": How we grew Dutton Sports`. Behaves like Sanity's banner link (inverts on hover) but goes nowhere yet: hovering shows the "Work in progress" tooltip. Will link to the case study and rotate through case results later. Kept as is, even though the logo strip calls $30k monthly recurring revenue.
- **Headline:** We automate operations and accelerate growth for brands going to global markets.
- **Subtitle:** The same systems we build and run for our own products, now working for yours.
- **Buttons:** Start building (red, filled) → contact form. Our products (outline) → products section.
- No visual or extra row. Sanity's copy-command and "Ask agent" buttons are left out on purpose.

## Logo strip

Sanity's two-row style with dashed cell borders. Draft: "Logo strip under hero" board on the showcase canvas.

- **Row 1, nine tool logos (white):** Claude, OpenAI, Meta, Google (G mark), Shopify, Slack, Stripe, Cloudflare, GitHub.
- **Row 2, three client results.** Each group is logo + big number on a dotted panel + mono caption with →, and links out in a new tab:

| Logo | Number | Caption | Link |
|---|---|---|---|
| Mun Foods | 70% | faster delivery cycle | https://sales.nylogit.com |
| Dutton Sports | $30k | monthly recurring revenue | https://duttonsports.com |
| Intellectus Partners (intellect.us) | $5B | assets under management | https://intellect.us |

- Logos (permission to use all three confirmed): Mun is a white silhouette traced from a screenshot (now `src/assets/logos/mun.png`), final as is; move it into the site's own assets during the build. Dutton is `../dutton/assets/logo/logo.svg` in white. Intellectus Partners, LLC (domain intellect.us) is its "+us" mark redrawn in white; use the company name in alt text and copy.

## Industries

- Sanity's three-card style: pixel visual on top, title with arrow, text.
- **Title:** We prove it works before you grow it.
- **Cards** (one sentence across two lines, max 18 words):
  - **Trade:** Grow your brand with targeted ads and high-intent keywords, backed by research that closes sales.
  - **Finance:** Automate your workflows and connect your tools, so running your business is one seamless experience.
  - **Recruitment:** Source, match and shortlist candidates automatically, with AI interviews that send you only the strongest.
- Card arrows → contact form. Arrow is Sanity's "↙" label; the word "JUMP" slides out beside it on hover.
- **Card visuals:** pixel images in white squares and dots only (no red), in Sanity's style: a container yard for Trade (a white container drops into the empty slot on hover), a bar chart for Finance (dotted bars, white last bar), profile cards for Recruitment (dotted cards, the middle one with a white person rises).

## Service blocks

Sanity's "agentic CMS" layout, one block per service: mono service name, hook (large), description, **Book demo** button (→ contact form), showcase animation, three points (mono title + one line). No "Learn more" links.

### Automation
- **Hook:** Spend less time on sourcing and quotes
- **Description:** We cut the hours your team spends gathering information. Suppliers come back compared on price and terms, competitor moves are tracked, and you decide what to do next.
- Points:
  - **SUPPLIER SHORTLISTS.** Suppliers found and compared on price, terms and lead time, ready for you to review.
  - **COMPETITOR TRACKING.** Your competitors' prices, listings and new products, gathered in one place.
  - **WHERE YOU WORK.** Results land in your email, sheets or chat, so nothing new to learn.
- We prepare the work and the person decides. Never imply that things are sent or approved on their own.

### AI Products
- **Hook:** Hand specialist work to trained agents
- **Description:** General models are good at many things but rarely at your exact task. We build and train agents for that task alone, on your data, until they do it better than any model out of the box.
- Points:
  - **TRAINED ON YOUR DATA.** Agents learn from your documents, past work and examples.
  - **BUILT FOR ONE JOB.** Each agent focuses on a single task and does it well.
  - **KEEPS IMPROVING.** Agents learn from corrections and get better the more they're used.

### Growth Marketing
- **Hook:** Right advertisement at the right moment
- **Description:** We run campaigns on high-intent keywords and time them for the moments people buy, like holidays, gifting seasons and payday. Every week we cut the search terms that waste money, test landing pages and move budget to what converts.
- Points:
  - **HIGH-INTENT KEYWORDS.** Bids only on searches from people ready to buy.
  - **TIMED CAMPAIGNS.** Budget rises before holidays, gifting seasons and payday.
  - **NO WASTED SPEND.** Terms that waste money get cut, and budget moves to what sells.

### SEO & GEO
- **Hook:** Be the brand AI recommends
- **Description:** AI assistants don't just read your website. They check Reddit, review sites, YouTube and third-party articles, and that's where most of their citations come from. We make sure you show up in both places.
- Points:
  - **ON YOUR SITE.** Pages that answer buyer questions, with facts a model can quote.
  - **OFF YOUR SITE.** Mentions on Reddit, review sites, YouTube and third-party articles.
  - **TRACKED DAILY.** See where AI assistants mention you and what it brings in.

### Software Development
- **Hook:** Software that does exactly what you need
- **Description:** If your tools don't fit your needs, cost too much per seat or slow your team down, we build one that does. Made around your work, and yours to keep.
- Points:
  - **BUILT AROUND YOUR WORK.** Screens and steps that match how your team already works.
  - **NO PER-SEAT FEES.** Add people as you grow without the bill growing with them.
  - **GROWS WITH YOU.** New features added as your business changes.

### Showcases

All drawn in HTML, in one shared dark app frame modelled on Sanity's product UI (nylogit logo, icon sidebar, panes, red accent). Canvas: https://claude.ai/artifact/K83UTLxrHeYQxqRPcT7CPy

- **Automation:** workflow canvas in a plain app-card style (not n8n-like). No step numbers. Cards show app logo, app name and step name. Flow: Markets: Market added → Claude: Research market (with Memory and HS codes chips below) → round Check node → Shopify: Publish listings (Approved) / Gmail: Send for review (Needs review, faded) → Slack: Notify team. The line into the running step animates with red dashes; a red spinner shows on the running card, a plain green check on finished ones. Sidebar lists 14 workflows; the open one is "New market launch".
- **AI Products:** a meeting window with an orb and a floating transcript. The interviewer is named **Lora**.
- **Growth Marketing:** search terms table and ad spend graph are static. Only the A/B slider widget animates. No dot before the graph title.
- **SEO & GEO:** ChatGPT in our theme, citing NY Logit.
- **Software Development:** Sales AI add-order screen. The header shows Mike Turner · Retail · Resale certificate · Net 30 ("Not saved yet" only in the line above the store name).

## Products

Sanity's sticky "All the tools your team loves" layout: left sidebar of mono product names, middle column scrolling through each product, one constant image on the right.

- **Title:** We run on what we build
- Each product: title, short description, bullet list, **Visit** button (opens the product site in a new tab).

| Product | Site |
|---|---|
| GTM AI | gtm.nylogit.com |
| Sales AI | sales.nylogit.com |
| HiringScout | hiringscout.ai |
| CallingScout | callingscout.ai |

### GTM AI
- **Title:** Discover how to enter and grow in a market
- **Description:** Find out which countries are worth selling in, and what it takes to win there.
- Estimate landed cost after shipping, taxes and duties
- Track competitor prices and social media posts
- Plan campaigns by timing, audience and region
- Run A/B tests and optimise bids and budgets

### Sales AI
- **Title:** Run your distribution business
- **Description:** Built for distributors with representatives in the field and deliveries going out every day.
- Book orders on the mobile app
- Invoice and dispatch in bulk
- Work out commissions for every representative
- Track what every shop owes
- Manage stock, accounting and taxes

### HiringScout
- **Title:** Interview every candidate, keep only the best
- **Description:** Get a shortlist of qualified candidates for every role, at any volume.
- Source candidates for every open role
- Match them against each job's requirements
- Run AI screening interviews
- Flag cheating during interviews
- Score every answer and rank the shortlist

### CallingScout
- **Title:** Voice AI for calls at scale
- **Description:** Handle high-volume inbound and outbound calls with voice AI that sticks to the dialogue you design.
- Detect voicemail and leave a message
- Transfer calls to a human agent
- Use any major model provider
- Stream call lifecycle events to your systems
- Get transcripts, recordings and extracted variables

### Constant image
Abstract, in the style of Sanity's canyon image. Draft: "Products · constant image" board on the canvas.

- A slot canyon photo by Sebastian Boguszewicz (Unsplash, unsplash.com/photos/YG_Fxyqz9xg, free commercial use), recoloured to near-black, #ED3327 and warm highlights.
- Four crops (`src/assets/products/canyon-a..d.png`) at different sizes on a grey gradient, with line-grid strips behind.
- A mono word list sits on top of each crop, fading from dark grey to white, with the product name in white:
  - LANDED COST, DUTIES, COMPETITORS, CAMPAIGNS, **GTM AI**
  - ORDERS, INVOICES, DISPATCH, COMMISSIONS, **SALES AI**
  - SOURCING, MATCHING, INTERVIEWS, SHORTLISTS, **HIRINGSCOUT**
  - VOICEMAIL, TRANSFERS, TRANSCRIPTS, WEBHOOKS, **CALLINGSCOUT**

## Enterprise

- **Title:** Enterprise-grade everything
- **Description:** Automate, market, sell and scale your operations across all your markets, teams and tools.
- **Button:** Book demo → contact form.
- **Badges:** SOC 2 and GDPR (the team delivered both in past client work).
- **Mono stats:** `99.9% UPTIME` · `24/7 SUPPORT`. Both are best effort, not a contractual SLA, so never write "SLA".
- **Badge captions:** BUILT TO SOC 2 · GDPR COMPLIANT.

## Tech stack

- **Title:** We build on the tools you already use.
- **Boxed subtitle:** We ship and iterate fast with coding assistants.
- **One row of white logo tiles** (Simple Icons; the Docker whale is from simple-icons v13): Claude, OpenAI, Gemini, Shopify, Next.js, Astro, React, Expo, Cloudflare, Docker, TypeScript, MongoDB, Python, Clerk, Google Sheets, Gmail, Slack, Google Ads, Meta Ads.
- Draft: "Tech stack" board on the canvas.

## Contact form

- **Title:** It worked for us. Now let's make it work for you.
- **Fields:** Name (required), Company (optional), Email (required), Phone (optional), Tell us about your project (required).
- **Button:** Submit.
- Hidden spam protection: honeypot, minimum fill time, Cloudflare Turnstile.
- After sending, a thank-you message replaces the form.

## Footer

- **Top left:** two big lines, "Read our publications on Substack" and "Subscribe to our newsletter", as one link with a shared hover → https://yahyamateen.substack.com. No email field.
- **Columns:** SERVICES (Automation, AI Products, Growth Marketing, SEO & GEO, Software Development), PRODUCTS (GTM AI, Sales AI, HiringScout, CallingScout → product sites), INDUSTRIES (Trade, Logistics, Finance, Recruitment, Telecommunications).
- **Bottom left:** social icons LinkedIn (https://linkedin.com/company/nylogit), Substack, GitHub (https://github.com/yahyavaleo).
- **Theme switcher** (light / dark / system), placed like Sanity's.
- **Brand mark:** the nylogit icon only. Never the wordmark (that one is for Substack and includes Yahya's name).
- **COMPANY column** (renamed from LEGAL, 2026-12-17; also links llms.txt): Privacy policy → `/privacy-policy`, Legal notice → `/legal-notice` (two separate pages, like Junca). The contact form links to the privacy policy.
- **Contact widget** (not a column): email contact@nylogit.com, then three WhatsApp numbers, each with a country flag. Numbers only, no addresses:
  - UAE: +971 55 203 8250
  - UK: +44 7497 132928
  - Pakistan: +92 315 7281353
- **Copyright:** © 2026 nylogit.

## FAQ

Visible section before the contact form, Junca-style: `<details>`/`<summary>`, same questions and answers in a `FAQPage` JSON-LD block. Answers long and specific like Junca's (50 to 120 words), real names and numbers.

Facts given by the user:
- **Cost:** own products are subscriptions, $10–$25 a month. Brand services (growth marketing, SEO & GEO, market entry/trade) have a fixed fee of $1,000–$2,000 plus a small commission on orders, agreed together, for a set period (usually the first year after launch). Custom software (automation and AI agents count as custom software) from $250 for small work, around $3,000 a month for more involved ongoing arrangements. Quote after a first call.
- **Time:** onboarding onto our own products takes a day, setup and data migration included. Brand services: 1–2 months of groundwork (Shopify store, domains, researching shippers and taxes, product catalogue, visuals), then ongoing management of advertisements, marketing and research, usually for years. Custom software: MVP in 3 days to 1 week, up to 2 weeks if complex, then 2 weeks to 2 months of refining with client feedback.
- **Ownership:** own products are licensed on subscription, not owned. Client data is the client's, isolated from other companies on the platform, and deleted on request. Brand-services work usually belongs to the client, but the first agreement may set other terms, including a small share for us. Custom software is usually handed over when done; we can keep hosting and running it (Cloudflare and so on) so the client skips setup and accounts.

- **Technologies:** Python, FastAPI, TypeScript, Next.js, React, Astro, Expo, MongoDB, Docker, Cloudflare; Claude, OpenAI and Gemini models; Claude Code and OpenAI Codex for engineering; Shopify, Google Ads, Google Search Console, Meta Ads; Gmail, Google Sheets, Slack.
- **Process:** first call (product, ambitions, scale) → rough timeline, budget and what we need from the client → proof it works (demo on an existing product or brand, an MVP, or a case study to review) → agreed goals and timeline → work in clear milestones; we handle testing, email warm-up, content writing, product catalogue and so on → we suggest better options and share research and lessons → client approves each milestone's deliverables and documents before we move on → direct contact with the people designing, researching and engineering.
- **Difference:** we only take on work we've done for ourselves and got results with; a track record of Silicon Valley level technology, tools and design, and we try to beat client expectations; direct contact with the people building, no account manager.
- **Location:** based in Pakistan for now (moving to the UK later; update the FAQ then). Works remotely with companies in the United States (W-8BEN provided), the United Kingdom and worldwide, unless prevented by law or existing agreements. UK line: once NY Logit Ltd is registered, say UK clients contract with NY Logit Ltd (registered in England and Wales). Until then, offer the UK International Data Transfer Agreement instead; never claim a UK company before it exists.

Order so far: 1 What does NY Logit do? · 2 How much does a project cost? · 3 How long does a project take? · 4 Who owns what we build? · 5 Which technologies do you use? · 6 How does a project work? · 7 What makes NY Logit different? · 8 Where are you based? Answers are plain paragraphs: no lists or structure inside an answer.
Junca's markup to follow: section `h2`, then each item a `<details>` whose `<summary>` holds the question as an `h3` plus a plus/minus icon (`aria-hidden`); answer in a `<p>`. All closed at first; opening one closes the others, with a smooth height animation. Visible text identical, word for word, to the `FAQPage` JSON-LD. Left column: a short line and a button to the contact form. No centred section title: the heading "Got a question? We're here to answer it." sits in the left column as a large h2 (48px), with no side line or button (changed 2026-12-17). English only.

### Text

Junca-length answers (about 50 to 85 words), Junca-style: open with a direct statement, give real numbers and names, no lists. Nine questions like Junca.

**What does NY Logit do?**
NY Logit is an automation and growth company for brands going to global markets. We build and run our own products, GTM AI, Sales AI, HiringScout and CallingScout, and use the same systems for our clients: automating sourcing and competitor research, training AI agents for specialist tasks, running growth marketing, SEO and GEO, and building custom software when existing tools don't fit. Clients include Intellectus Partners, Dutton Sports and Mun Foods.

**How much does a project cost with NY Logit?**
Pricing depends on the service. Our own products are subscriptions, from $10 to $25 a month. Brand services such as growth marketing, SEO and GEO have a fixed fee of $1,000 to $2,000, plus a small commission on orders that we agree together, usually for the first year after launch. Custom software, including automation and AI agents, starts at $250 for small pieces of work, and ongoing arrangements are around $3,000 a month. After a first call, you get a quote for your scope.

**How long does a project take with NY Logit?**
Onboarding onto our own products takes a day, including setup and data migration. Brand services start with one to two months of groundwork, such as your Shopify store, shipping, taxes, product catalogue and visuals, then continue as ongoing management of your advertisements, marketing and research, usually for years. For custom software, we build a first working version in 3 days to 2 weeks, then refine it with your feedback over another 2 weeks to 2 months.

**Who owns what NY Logit builds?**
Our own products stay ours, and you use them under a licence for as long as your subscription runs. Your data always belongs to you: no other company on the platform can see it, and we delete it whenever you ask. Brand work, such as your store, catalogue and marketing, usually belongs to you, unless our first agreement gives us a small share. Custom software is handed over when it's done, or we keep hosting and running it for you if you prefer.

**What support do you offer after launch?**
We stay on after launch. You get 24/7 support on a best-effort basis, and we aim for 99.9% uptime on everything we host. Questions, bugs and change requests go straight to the people who built your project, and larger changes are planned with you as your business grows.

**Which technologies does NY Logit use?**
Backends run on Python and FastAPI, web apps on TypeScript with Next.js and Astro, and mobile apps on Expo. Data lives in PostgreSQL, MongoDB and Redis, with Clerk for sign-in, deployed with Docker to Cloudflare through GitHub Actions CI/CD. AI agents run on Claude, OpenAI and Gemini models, built with LangChain and Google ADK, and we engineer with Claude Code and OpenAI Codex. We integrate with Google and Microsoft products, Slack, HubSpot, Salesforce, Stripe, and email through Resend or SMTP, and run growth on Shopify, Google Ads, Google Search Console and Meta Ads.

**How does a project with NY Logit work?**
It starts with a call to understand your product, your ambitions and your scale, followed by a rough timeline, budget and what we need from you. We then show you it can work, with a demo, a first working version or a case study. Once we agree on goals, we work to clear milestones, take on the heavy lifting and suggest better options as we go. You approve each milestone before we move on, and you talk directly to the people doing the work.

**What makes NY Logit different from other technology agencies?**
Three things. Proven methods: we only take on work we've already done for ourselves and got results with, so you're not paying for experiments. A high standard: technology, tools and design delivered at a Silicon Valley level for clients such as Intellectus Partners, and we work to beat what they expect. And direct access: you talk to the people building your project, with no account manager in between.

**Where is NY Logit based, and do you work with international clients?**
NY Logit is based in Lahore, Pakistan. We work remotely in English (C1 level) with companies in the United States, the United Kingdom, the United Arab Emirates and worldwide, unless the law or an existing agreement prevents it. US clients receive a W-8BEN form for their tax records, UK clients can sign the UK International Data Transfer Agreement, and for UAE clients we handle personal data under the UAE Personal Data Protection Law.

## Structured data

Follow Junca's JSON-LD graph (`docs/junca.md`). Organization lists the founder as a Person: Yahya Mateen, Founder, `sameAs` https://linkedin.com/in/yahyamateen. Company LinkedIn (https://linkedin.com/company/nylogit) goes in the Organization's `sameAs`. Not shown visibly on the page.

## Legal pages

Modelled on Junca's `/privacy-policy` and `/legal-notice` (plain English, about 800 words each, "Last updated" date at the top, same section order).

- **Business:** until registration, the pages say "NY Logit, run by Yahya Mateen" (no "Ltd": trading as Ltd before registration is an offence in the UK). Once NY Logit Ltd is registered in the UK, switch to the Ltd name and add the company number.
- **Owner and responsible person:** Yahya Mateen.
- **Business address:** 14 Street, Orchard-1, Paragon City, Lahore, Pakistan (where NY Logit is run today).
- **UK contact address:** 38 Ernest Avenue, London, SE27 0DJ, United Kingdom.
- **UAE:** NY Logit also works with UAE clients; the legal notice gives the UAE contact address: Office 101, Deira, Dubai, United Arab Emirates and the privacy policy covers the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) alongside UK GDPR. Data from the form is processed in Pakistan.
- **Privacy and contact email:** contact@nylogit.com.
- **Phone on the legal notice:** UK only, +44 7497 132928.
- **Development credit:** nylogit.
- **Data and providers (my call, following Junca):** contact form fields; Cloudflare (hosting, Turnstile spam check, Web Analytics with no cookies); Cloudflare Email Routing (nylogit.com mail goes through it, per the MX records); Resend to deliver form messages; Gmail (Google) as the inbox contact@ forwards to. Form messages go only to that inbox, no CRM or sheet. Form messages kept at most 3 years after last contact; analytics are anonymous. No cookies, so no cookie banner. UK GDPR rights, complaints to the ICO.

## Links

| Link | Goes to |
|---|---|
| Services ▾ items | Their service block |
| Industries ▾ items | Industries section (all five, including Logistics and Telecommunications) |
| Projects | Start of the service blocks |
| Studio | Not a link yet. On hover, a blocky tooltip in the site's square style reads "Work in progress", with a mouse-pointer arrow icon before the text |
| Articles | yahyamateen.substack.com |
| Contact, Start building (navbar and hero), industry arrows, Book demo | Contact form |
| Our products (hero) | Products section |
| Product Visit buttons, logo strip row 2, footer Products column | External sites, new tab |
| Footer Legal column, form privacy line | `/privacy-policy`, `/legal-notice` |
| Contact widget | `mailto:` for the email; WhatsApp numbers → `https://wa.me/<number>`, new tab |

## Sanity effects to copy

Details in `docs/sanity.md`. Copy: the theme tokens and footer switcher, the dashed grid with its cursor effect, pill buttons with colour-swap hover, notched hero buttons with the cell trail, the word-by-word heading reveal, the rotating projects tabs (5s progress bars), the navbar turning solid on scroll, and the mobile logo marquee. Skip: the logo swap effect (our nine tools stay fixed) and the stats marquee.

## Themes

Dark is the main design. Light and system themes follow Sanity's light variant. The switcher sits in the footer. To study on sanity.io before building.

## Responsive

- **1920px and up:** desktop design, content capped at 1920 and centred.
- **1024–1920px:** the same desktop layout, scaled down fluidly. Check every section at 1024.
- **Below 1024px:** one mobile layout.

Why 1024: sanity.io switches its navbar to the hamburger below 1024 (its breakpoints are 768, 1024 and 1280). A switch at 1280 would send laptops with display scaling (1366 at 125% ≈ 1093px, 1536 at 125% ≈ 1229px) to the mobile layout.

Mobile, following sanity.io's mobile site:

- **Navbar:** logo, Start building, hamburger (Contact moves into the menu).
- **Menu:** Sanity's full-screen sheet, no animation. Top bar (67px, solid line below): logo and close. Rows at 24px with no dividers: Services ›, Industries ›, Projects, Studio (greyed, "Work in progress" tag) and Articles. Services and Industries switch the sheet to a sub-list, with a back arrow, the title in mono and close in the top bar. Pinned at the bottom, side by side above a solid line: Start building (red, black text) and Contact (white fill).
- **Hero:** bar, headline and subtitle, then both buttons full width, stacked.
- **Logo strip:** row 1 scrolls sideways. Row 2 becomes three stacked rows: logo left, "metric caption →" right.
- **Industries:** heading, then the three cards stacked, compact, with a smaller image.
- **Service blocks:** label, hook, description, Book demo and a scaled-down showcase. The three points are hidden.
- **Products:** heading, then the tabs in a sideways-scrolling row that sticks to the top while the section is in view and switches as you scroll. The constant image shows once, after the last product.
- **Enterprise, tech stack, contact form and footer:** stacked like Sanity's mobile versions. Footer columns in a two-column grid, social icons at the bottom.

## Next steps

1. Study sanity.io closely: background grid, animations, hover effects, light theme, theme switcher.
2. Study juncastudio.com's implementation thoroughly: components, SEO/GEO, security, performance.
3. Write the implementation plan.
4. Build.
