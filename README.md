# NEXORA Skilltech — Website

**Bridging Students with Industry.**

The official website for NEXORA Skilltech, an internship and skill development platform that connects engineering and diploma students, colleges, and industries.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4 (custom navy / silver design tokens in `src/app/globals.css`)
- [Motion](https://motion.dev) for animations
- [Lucide](https://lucide.dev) icons
- Fonts: Instrument Serif (display) + Manrope (text)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/                 Routes (one folder per page)
  components/
    layout/            Navbar, Footer
    home/              Home page sections
    ui/                Button, Reveal (scroll animations), SectionHeading
    PageHero.tsx       Shared dark page header
    CtaBand.tsx        Shared call-to-action band
    Logo.tsx           Brand logo (swap in the official file here)
    forms/             Form controls, FormShell, the three forms
  app/actions/         Server actions that validate and save submissions
  lib/
    site.ts            Brand name, contact details, navigation
    content.ts         Services, process steps and other copy
    audiences.ts       Students / colleges / industry copy, internship areas
    forms/             Option lists and validation schemas (shared client + server)
    submissions.ts     Where submissions are stored
```

## Form submissions

The Student Registration, Industry Enquiry and Contact forms validate in the
browser and again on the server, include a hidden honeypot field against spam,
and return a reference number (e.g. `NX-STU-7K3Q9P`).

Until the database is added (Phase 5), submissions are written to
`.data/<kind>.jsonl` on the machine running the site. This folder is
git-ignored and is **not** suitable for production hosting.

## Build phases

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Foundation, design system, navigation, footer, Home page | ✅ Done |
| 2 | About Us, Our Services, How It Works | ✅ Done |
| 3 | For Students, For Colleges, Industry Partners, Internship Opportunities | ✅ Done |
| 4 | Contact Us, Student Registration form, Industry Enquiry form | ✅ Done |
| 5 | Database, form APIs, password-protected admin page | ⏳ |
| 6 | Polish, SEO, hosting and deployment | ⏳ |
