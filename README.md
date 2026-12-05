# Kat Wainwright

Personal site for Kat (Kathleen) Wainwright, Broker Associate (CLHMS, CRS) at Bramlett Partners in Austin. The canonical URL is [https://katwainwright.com](https://katwainwright.com).

The landing page, listings, area guides, journal, and videos are driven by files in `content/`. Adding a page of those types does not require a code change.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:43217](http://localhost:43217).

```bash
npm run build
npm start
```

`npm start` serves the production build on port 3000 unless you pass `-p`.

## Content

| Kind | Folder | Route |
| --- | --- | --- |
| Listings | `content/listings/*.json` | `/listings` and `/listings/[slug]` |
| Area guides | `content/guides/*.md` | `/guides` and `/guides/[slug]` |
| Journal | `content/posts/*.md` | `/blog` and `/blog/[slug]` |
| Videos | `content/videos/*.json` | `/videos` and `/videos/[slug]` |

The filename (without the extension) is the URL slug. Copy a sample file, rename it, and fill in the fields. Restart the dev server if a new file does not show up.

Shared facts live in `content/site.json`. The full biography is `content/about.json`. Trusted partners are `content/partners.json` (the top bar links to `/partners`). Services, testimonials, and causes are the JSON files next to `site.json`.

### Add a trusted partner

Add an object to the array in `content/partners.json`:

```json
{
  "name": "Example Lending",
  "role": "Lender",
  "url": "https://example.com",
  "note": "One sentence on how Kat works with them."
}
```

`url` and `note` can be empty strings.

### Add a listing

Create `content/listings/your-slug.json`:

```json
{
  "address": "1200 Example Trail",
  "city": "Bee Cave",
  "state": "TX",
  "price": 875000,
  "beds": 4,
  "baths": 3,
  "sqft": 2410,
  "acres": 0.4,
  "status": "For Sale",
  "videoUrl": "https://www.youtube.com/watch?v=VIDEO_ID",
  "photos": [
    { "src": "/images/listings/example.webp", "alt": "Front of the house" }
  ],
  "summary": "One sentence for search results and cards.",
  "description": "The paragraph on the listing page."
}
```

`price` and `acres` may be `null`. A null price displays as “Price TBD”. `status` is free text; the sample uses “For Sale”. `videoUrl` is optional. Put photos in `public/images/listings/` and reference them from the site root (`/images/...`). An empty `photos` array shows a labeled placeholder.

### Add an area guide

Create `content/guides/round-rock.md`:

```md
---
title: Round Rock
area: Round Rock
excerpt: One or two sentences for the index card.
---

The guide itself, in markdown. Headings, lists, and links are rendered.
```

Bee Cave is the sample. Blanco and the rest of the Hill Country follow the same shape.

### Add a journal post

Create `content/posts/spring-note.md`:

```md
---
title: A note on the market
date: 2026-12-05
excerpt: One or two sentences for the index and search results.
---

Write the post in markdown. `date` is `YYYY-MM-DD` and controls sort order.
```

Do not invent citywide statistics. If a number is not from a current search, leave it out.

### Add a video

Create `content/videos/your-slug.json`:

```json
{
  "title": "Home tour title",
  "youtubeId": "VIDEO_ID",
  "date": "2026-12-05",
  "duration": "3:06",
  "thumbnail": "/images/videos/your-slug.webp",
  "description": "One or two sentences."
}
```

`youtubeId` is the 11-character id from `youtube.com/watch?v=`. The homepage and `/videos` list every file, newest `date` first. The channel linked from the site is [youtube.com/@austintxhomes](https://www.youtube.com/@austintxhomes). Save a thumbnail under `public/images/videos/`.

## Contact form

The form on the homepage and at `/contact` posts to `POST /api/contact`. Until a delivery service is configured, the API responds with a clear message and nothing is stored.

Set the variables in the Vercel project (or in `.env.local`, which is gitignored). `.env.example` lists the names.

**Webhook.** Set `CONTACT_WEBHOOK_URL` to a Formspree, Zapier, Make, or other endpoint that accepts JSON. The body is:

```json
{
  "name": "Alex Rivera",
  "email": "alex@example.com",
  "phone": "512-555-0100",
  "interest": "Buying",
  "message": "Looking in Bee Cave.",
  "source": "https://katwainwright.com"
}
```

**Resend.** Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` to a verified sender on your domain, for example `Kat Wainwright <hello@katwainwright.com>`. Mail goes to `CONTACT_TO_EMAIL`, which defaults to `kat@bramlettpartners.com`. The visitor’s address is set as `reply_to`.

If `CONTACT_WEBHOOK_URL` is set, it is used and Resend is skipped. A hidden company field is a honeypot; filled-in submissions are ignored.

## Texas compliance

Every page footer includes:

- Bramlett Partners, 6850 Austin Center Blvd Suite 180, Austin, TX 78731, (512) 910-7497
- Kat Wainwright’s TREC license #561096
- A link labeled “Texas Real Estate Commission Information About Brokerage Services”
- A link labeled “Texas Real Estate Commission Consumer Protection Notice”, pointed at [TREC’s CN 1-5 notice](https://www.trec.texas.gov/forms/consumer-protection-notice)
- An Equal Housing Opportunity statement

**TODO:** The Information About Brokerage Services link currently opens `/compliance/iabs`, a placeholder. It must be replaced with Bramlett Partners’ own completed IABS PDF (not a blank TREC form). Save that file as `public/documents/iabs.pdf`, then set `compliance.iabsHref` in `content/site.json` to `/documents/iabs.pdf`.

## Deploy on Vercel

This is a Next.js app. Import the Git repository in Vercel and leave the framework preset on Next.js. No extra build command is required.

The canonical origin is hardcoded as `https://katwainwright.com` in `src/lib/site.ts`. Metadata, Open Graph, the sitemap, `robots.txt`, and schema.org JSON-LD all use that origin. You do not need a site-URL environment variable.

`next.config.ts` permanently redirects `www.katwainwright.com` to `https://katwainwright.com`, including the path. Also set that redirect in the Vercel domain settings so it happens at the edge.

### Point katwainwright.com and www at the deployment

1. In the Vercel project, open **Settings → Domains**.
2. Add `katwainwright.com`. When Vercel offers to add `www`, accept it.
3. Set `katwainwright.com` as the primary domain. Set `www.katwainwright.com` to **Redirect to** `katwainwright.com`. Visitors on either host should land on `https://katwainwright.com`.
4. At the registrar, or wherever DNS for the domain is hosted, add the records Vercel shows on that Domains page. The dashboard is the source of truth: Vercel assigns the apex address and the `www` target per project, and a copied value from another project can stay on “Invalid Configuration.”

Use the records the project displays. They follow this shape:

| Host | Type | Name | Value |
| --- | --- | --- | --- |
| `katwainwright.com` | A | `@` | The IPv4 address shown for this project |
| `www.katwainwright.com` | CNAME | `www` | The hostname shown for this project |

Vercel’s own docs still use `76.76.21.21` and `cname.vercel-dns.com` as the examples, and those older targets continue to work. Newer projects are often shown a different anycast address (commonly `216.198.79.1`, sometimes with a second A record such as `64.29.17.1`) and a project-specific CNAME such as `<id>.vercel-dns-017.com`. If the Domains page lists more than one A record, add each of them.

5. Remove any other A, AAAA, or CNAME records on `@` and `www` so they do not conflict. Vercel does not serve custom domains over IPv6; an old AAAA record on these names should come off.
6. If the DNS host proxies traffic (Cloudflare’s orange cloud), turn the proxy off until Vercel reports a valid configuration and issues the certificate.
7. Leave MX and email TXT records alone. Changing nameservers to Vercel (`ns1.vercel-dns.com` and `ns2.vercel-dns.com`) is optional. Do that only after copying every existing record, especially mail, into Vercel DNS. Pointing the website with the A and CNAME records above does not require a nameserver change.
8. If Vercel asks you to prove you control the domain, add the TXT record it shows at `_vercel.katwainwright.com`.
9. DNS can take up to 24–48 hours to propagate. Vercel issues the HTTPS certificate after the records match. Check status under **Settings → Domains**.

After the domain is valid, confirm these URLs:

- `https://katwainwright.com`
- `https://www.katwainwright.com` (should redirect to the apex)
- `https://katwainwright.com/sitemap.xml`
- `https://katwainwright.com/robots.txt`

## Photos

Portraits are the photographs published on Kat’s Bramlett Partners profile, saved in `public/images/` so the site does not depend on that host. The Open Graph image is `public/images/og.jpg`. Listing and video stills are frames from her YouTube channel `@austintxhomes`.
