# Web Development Agencies AE

A directory of web development agencies based in UAE, for companies hiring a web developer.

Agencies are ranked by total score. The points behind every score are in `docs/scoring-2026-12.md`; the method is on
`/how-we-rank`. When you re-score, update `src/data/checks.json`, then `scores` and
`rank` in `src/data/listicles.json`. The build fails if they do not add up. The worked example on `/how-we-rank` is in
`src/lib/data/methodology.ts`.

## City pages

City pages reuse the UAE ranking: they keep the agencies whose `location.city` or `office_cities`
matches and number them from 1.
To add a city:

1. Add its agencies to `src/data/listicles.json`, scored and ranked with the others.
2. Add `{ slug, name }` to `src/lib/data/cities.ts`, with optional `readme` and `faqs`.
3. Add a link to the Browse column of `footerNav` in `src/lib/data/site.ts`.

The page, both sitemaps, site search and the city buttons then pick it up.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
npm run typecheck
npm run preview    # build for Cloudflare and run it locally
npm run deploy     # build for Cloudflare and deploy (needs `npx wrangler login`)
```

## Stack

Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Radix UI, Framer Motion, Lucide icons.
Fonts: Inter (body), Inter Tight (headings and buttons), Instrument Serif (italic accent).

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home |
| `/categories`, `/categories/services` | Category groups, and every service |
| `/categories/[slug]` | One service: its ranking, or "Ranking in progress" |
| `/categories/web-development/[city]` | One city's ranking (Dubai, Abu Dhabi) |
| `/agencies` | Every agency, with search and filters (`?q=` pre-fills the search) |
| `/agencies/[slug]` | One agency's profile |
| `/how-we-rank` | Ranking method |
| `/submit-project` | Project brief form |
| `/list-your-agency` | How agencies get listed |
| `/contact` | Contact form |
| `/privacy`, `/terms` | Legal pages |

The bare domain redirects to www in `next.config.ts`.

## Editing content

- **Agencies and rankings:** `src/data/listicles.json`. Every field is explained in
  `src/data/README.md`. Logos go in `public/logos/`.
- **Services:** `src/lib/data/categories.ts`. Keep each `agencies` count in step with the JSON.
- **Home page steps, hiring guide, FAQs, ranking factors:** `src/lib/data/marketing.ts`.
- **Site name, email, menu and footer links:** `src/lib/data/site.ts`.
- **Colours, type scale, shadows:** `src/app/globals.css`.

## Forms

The contact, project and newsletter forms post to `src/app/api/enquiry/route.ts`, which emails
each submission through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and fill
it in, and add the same values in your hosting settings.

Until that is done, or if sending fails, visitors see an error with a button that opens the
finished message in their own email app.

## Hosting on Cloudflare

The site runs on Cloudflare Workers through the [OpenNext adapter](https://opennext.js.org/cloudflare).
Settings live in `wrangler.jsonc` and `open-next.config.ts`. Every page is built ahead of time and
served from Workers static assets, so no R2 bucket or other paid service is needed.

To deploy from GitHub, in the Cloudflare dashboard go to Workers & Pages, Create, Import a
repository, pick this repo and use:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`

Add `RESEND_API_KEY`, `ENQUIRY_FROM` and, if wanted, `ENQUIRY_TO` under the Worker's
Settings, Variables and Secrets. Every push to `main` then deploys again.
