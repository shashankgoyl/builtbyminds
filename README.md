# BuiltByMinds — website

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4. Fully static export, ready for **Cloudflare Pages**.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site → /out
npm start          # preview /out locally
```

## Before going live — edit these

| What | Where |
|---|---|
| Domain, email, phone, WhatsApp, socials, city | `src/lib/site.ts` (one file drives every page, meta tag, JSON-LD, sitemap and llms.txt) |
| Services, FAQs, process, industries, blog posts | `src/lib/content.ts` |
| About-page story (write your real one) | `src/app/about/page.tsx` |
| Privacy & Terms (have a lawyer review) | `src/app/privacy`, `src/app/terms` |
| Share image (1200×630) | `public/og.png` |

Add real case studies, testimonials and client logos only once you have them, with permission. Made-up ones hurt trust and can get you penalized by Google.

## Deploy to Cloudflare Pages

**Option A: Git (recommended).** Push to GitHub, then go to Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
- Build command: `npm run build`
- Output directory: `out`
- Environment variable: `NODE_VERSION = 22`

**Option B: CLI.** `npm run build && npm run cf:deploy` (asks you to log in to Wrangler the first time).

Then add your custom domain in Pages → Custom domains.

### Contact form & database
Every brief is saved to **Supabase** (project `zucjhsguvrugoysbujal`, table `public.leads`). The table and its security rules are in `supabase/migrations/`. The website can only *insert* leads; view and manage them in Supabase → Table Editor → leads (update the `status` column as you follow up).

The form posts to `functions/api/contact.ts`, a Cloudflare Pages Function that emails you each brief through [Resend](https://resend.com). In Pages → Settings → Variables, set `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM`. Until those are set, the form falls back to opening the visitor's email app with the brief filled in, so no lead is lost.

## What's built in for SEO / AEO / GEO

**SEO**
- Unique title, description, canonical, Open Graph and Twitter card on every page (`src/lib/seo.ts`)
- `sitemap.xml`, `robots.txt`, web manifest, icons
- Static HTML for every page, so it's fast and fully crawlable. Semantic headings, breadcrumbs, internal linking
- Security and caching headers (`public/_headers`), 301 redirects (`public/_redirects`)

**AEO (answer engines, featured snippets)**
- JSON-LD: Organization + ProfessionalService, WebSite, Service, FAQPage, HowTo, BreadcrumbList, BlogPosting, ItemList
- Question-style headings with short, direct answers ("What is BuiltByMinds?", per-service "What is…" blocks)
- TL;DR summaries and tables of contents on articles

**GEO (AI search: ChatGPT, Claude, Perplexity, Gemini)**
- `/llms.txt` and `/llms-full.txt`, generated from the same content
- `robots.txt` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others)
- Consistent entity facts (name, services, location, contact) everywhere

## After launch
1. Verify the domain in Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.
2. Turn on Cloudflare Web Analytics (no cookies).
3. Create a Google Business Profile and LinkedIn page, then add their URLs to `site.socials`.
4. Publish one useful article a month (add it to `posts` in `content.ts`).
5. Add real case studies as projects ship.

## Structure
```
src/app/            pages: home, services/[slug], industries, process, pricing, about, faq, contact, blog/[slug], legal
src/app/*.ts        sitemap, robots, manifest, llms.txt routes
src/components/     Header, Footer, ContactForm, BuildConsole, Reveal, GlowCard, ui
src/lib/            site.ts (brand facts), content.ts (copy), seo.ts (metadata + JSON-LD)
functions/api/      Cloudflare Pages Function for the contact form
```
