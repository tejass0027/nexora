# NEXORA Skilltech — Website

**Bridging Students with Industry.**

The official website for NEXORA Skilltech, an internship and skill development platform that connects engineering and diploma students, colleges, and industries.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4 (custom navy / silver design tokens in `src/app/globals.css`)
- [Motion](https://motion.dev) for animations, [Lucide](https://lucide.dev) icons
- Fonts: Instrument Serif (display) + Manrope (text)
- PostgreSQL (hosted on [Railway](https://railway.com)) via [Drizzle ORM](https://orm.drizzle.team)
- [Zod](https://zod.dev) validation shared by browser and server

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in ADMIN_PASSWORD and ADMIN_SESSION_SECRET
npm run dev
```

Open http://localhost:3000 for the website and http://localhost:3000/admin for the admin dashboard.

Without `DATABASE_URL`, development uses a built-in embedded PostgreSQL stored in
`.data/pglite` (git-ignored) and creates the tables automatically — no setup needed.

## Environment variables

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. On Railway use `${{Postgres.DATABASE_URL}}`; locally use the Postgres service's `DATABASE_PUBLIC_URL`. Optional in development. |
| `ADMIN_PASSWORD` | Password for `/admin`. |
| `ADMIN_SESSION_SECRET` | Random string (32+ characters) that signs admin sessions. Changing it signs everyone out. |
| `NEXT_PUBLIC_SITE_URL` | Public address used for the sitemap, canonical links and social previews (e.g. `https://nexoraskilltech.com`). |

## Deployment (Railway)

The live site runs on Railway in the **nexora** project:

- **website** service — built from this repository's `main` branch with Railpack.
  Every push to `main` deploys automatically.
  - Start command: `npm run start` · Port: `8080` · Healthcheck: `/`
  - Pre-deploy: `npm run db:migrate:prod` applies any new migrations before the release goes live
  - Variables: `DATABASE_URL=${{Postgres.DATABASE_URL}}` (private network), `ADMIN_PASSWORD`,
    `ADMIN_SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`, `PORT=8080`, `NPM_CONFIG_INCLUDE=dev`
- **Postgres** service — the database.

To use a custom domain: add it under the website service → Settings → Networking,
create the DNS record Railway shows, then update `NEXT_PUBLIC_SITE_URL` to the new address.

## Database

Schema lives in `src/db/schema.ts`; SQL migrations are generated into `drizzle/`.

```bash
npm run db:generate   # after changing schema.ts, create a new migration
npm run db:migrate    # apply migrations to the database in DATABASE_URL
npm run db:studio     # browse the data in Drizzle Studio
```

Tables: `student_registrations`, `industry_enquiries`, `contact_messages`. Each row
has a reference number (e.g. `NX-STU-7K3Q9P`), a follow-up status
(`new` → `reviewing` → `contacted` → `closed`) and private admin notes.

## Admin dashboard (`/admin`)

- Password sign-in with signed, HTTP-only session cookies (8 hours) and
  rate-limited attempts (5 per 15 minutes)
- Dashboard with totals, new items and this week's activity
- Lists for students, industry enquiries and messages with search, status
  filters and pagination
- Detail view with one-click email / call / WhatsApp, status updates and notes
- CSV export (respects the current search and filter; safe to open in Excel)

## Form submissions

The Student Registration, Industry Enquiry and Contact forms validate in the
browser and again on the server, include a hidden honeypot field against spam,
and show the visitor a reference number.

## Project structure

```
src/
  app/
    (site)/            Public website pages (shared navbar + footer)
    admin/             Admin login, dashboard, lists, details, CSV export
    actions/           Server actions for the public forms
  components/
    layout/ home/ ui/  Website building blocks
    forms/             Form controls, FormShell, the three forms
    admin/             Admin UI pieces
    Logo.tsx           Brand logo (badge image in public/brand/nexora-logo.png)
  db/                  Database schema and connection
  lib/
    site.ts            Brand name, contact details, navigation
    content.ts         Services, process steps and other copy
    audiences.ts       Students / colleges / industry copy, internship areas
    forms/             Option lists and validation schemas
    admin/             Auth, queries, formatting for the admin area
    submissions.ts     Saves form submissions to the database
  proxy.ts             Redirects signed-out visitors away from /admin
drizzle/               SQL migrations
```

## Build phases

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Foundation, design system, navigation, footer, Home page | ✅ Done |
| 2 | About Us, Our Services, How It Works | ✅ Done |
| 3 | For Students, For Colleges, Industry Partners, Internship Opportunities | ✅ Done |
| 4 | Contact Us, Student Registration form, Industry Enquiry form | ✅ Done |
| 5 | PostgreSQL database on Railway, password-protected admin dashboard | ✅ Done |
| 6 | SEO, icons, error pages, security headers, Railway deployment | ✅ Done |
