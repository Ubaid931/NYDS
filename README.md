# KYDS — Kashmir Youth Development Summit

Official full-stack web application and digital publishing platform for the **Kashmir Youth Development Summit (KYDS)** — a youth-led, non-profit intellectual organisation rooted in Kashmir.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 (`src/app/globals.css`) with *Newsreader* & *Plus Jakarta Sans* (`next/font/google`)
- **Database & ORM:** Prisma ORM + SQLite (`file:./dev.db`, PostgreSQL-ready via `DATABASE_URL`)
- **Authentication:** `bcryptjs` password verification + HTTP-only HMAC-SHA256 session cookies (`src/proxy.ts`)
- **Validation & Security:** Zod validation, honeypot spam protection, IP rate limiting, and XSS-safe Markdown rendering

## Quick Start (Windows / macOS / Linux)

1. **Install dependencies & configure local database**
   ```bash
   npm install
   npm run setup
   ```
   `npm run setup` creates `.env` from `.env.example` (if missing), generates the Prisma client, applies SQLite migrations, and seeds the database.

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Default Admin Credentials (Seeded)

- **Login URL:** `/admin/login`
- **Email:** `editor@kyds.org`
- **Password:** `KYDS-Editorial-2026!`

> Change this password or override `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` in `.env` before running `npx prisma db seed` in production.

## Key Features & Routes

- `/` — Organisation-first Home (hero, vision/mission, featured initiatives, latest journal articles, announcement strip, newsletter signup)
- `/about` — Our Story, Vision, Mission, 6 Core Objectives, Philosophy, Founders highlight
- `/initiatives` & `/initiatives/[slug]` — Kashmir Youth Development Summit, Zirak Matsar Movement, Upcoming Programmes + embedded Event Registration
- `/journal`, `/journal/[slug]`, `/journal/submit` — 6-section digital journal with live search, category pills, reading progress bar, share controls, manuscript upload, and private editorial queue (`PENDING`)
- `/team` — Department-grouped team directory
- `/get-involved` — Tabbed hub for Membership, Volunteer, Collaboration, Journal Submission, and Event Registration
- `/contact` — Official contact channels & enquiry form
- `/unsubscribe` — Token-based newsletter unsubscribe
- `/admin` — Protected Editorial & Programme CMS (Overview, Editorial Review Queue with one-click promote to Draft/Published, Journal CMS with live preview & scheduling, Initiatives & CSV registrant export, Team Manager, Applications & Contact Inbox, Site Content & Newsletter manager)
