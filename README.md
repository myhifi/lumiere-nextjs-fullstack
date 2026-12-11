# 🍽️ Lumière Restaurant — Full-Stack Next.js Application

> A production-ready, bilingual (Arabic + English), 7-locale restaurant platform with an intelligent table-assignment engine, secure Stripe checkout, order tracking, automated email receipts notifications, a zero-download Smart FAQ Assistant, complete admin dashboard, authentication, and About page. Built with Next.js 16, Prisma, and PostgreSQL. Deployed on Vercel. Full RTL/LTR support.

[![Live Demo](https://img.shields.io/badge/Live-Demo-c9a961?style=for-the-badge&logo=vercel)](https://lumiere-nextjs-fullstack.vercel.app)
[![Portfolio Phases](https://img.shields.io/badge/Portfolio-22%20Phases-1a1a1a?style=for-the-badge&logo=read-the-docs)](https://lumiere-nextjs-fullstack.vercel.app/portfolio/phase-22-ai-copilot.html)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/myhifi/lumiere-nextjs-fullstack)

[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-6-2d3748?style=flat-square&logo=prisma)](https://www.prisma.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169e1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![next-intl](https://img.shields.io/badge/next--intl-4-1a1a1a?style=flat-square&logo=i18next&logoColor=white)](https://next-intl-docs.vercel.app)
[![Locales](https://img.shields.io/badge/Locales-7-c9a961?style=flat-square)](https://lumiere-nextjs-fullstack.vercel.app)
[![Assistant](https://img.shields.io/badge/Smart%20Assistant-Zero%20Download-1a1a1a?style=flat-square)](https://lumiere-nextjs-fullstack.vercel.app/en/about)
[![CI](https://github.com/myhifi/lumiere-nextjs-fullstack/actions/workflows/ci.yml/badge.svg)](https://github.com/myhifi/lumiere-nextjs-fullstack/actions/workflows/ci.yml)

---

## 🎬 Demo Video

[![Lumière — Full-Stack Restaurant Platform](https://img.youtube.com/vi/41rTBtHKGWE/maxresdefault.jpg)](https://youtu.be/41rTBtHKGWE)

**▶️ [Watch the 110-second walkthrough](https://youtu.be/41rTBtHKGWE)**

*7 languages · smart reservations · Stripe checkout · admin dashboard · audit trail*

---

## 🌐 Live Demo

| Page | URL |
|---|---|
| **Homepage** | https://lumiere-nextjs-fullstack.vercel.app |
| **Menu** | https://lumiere-nextjs-fullstack.vercel.app/en/menu |
| **Reservation** | https://lumiere-nextjs-fullstack.vercel.app/en/reserve |
| **About** | https://lumiere-nextjs-fullstack.vercel.app/en/about |
| **Admin Dashboard** | https://lumiere-nextjs-fullstack.vercel.app/en/admin |
| **Full Project Walkthrough** | [Phase 1 → Phase 22](https://lumiere-nextjs-fullstack.vercel.app/portfolio/phase-15-order-tracking.html) |

> **Languages:** All pages work under `/ar`, `/en`, `/fr`, `/de`, `/es`, `/it`, `/zh` prefixes. Arabic is RTL; the rest are LTR.

---

## 🤖 Smart FAQ Assistant

A floating chat panel that answers common restaurant questions in **all 7 supported languages** — with **zero external API**, **zero download**, and **sub-50ms responses**.

**How it works:**
- The user types a question in any language (`what time do you open?`, `إيه مواعيد العمل؟`, `营业时间是什么？`)
- A pure TypeScript **intent matcher** scores the query against 10 keyword lists (one per intent)
- The winning intent's response is pulled from the current locale's translation file
- The whole thing runs server-side as a Next.js **Server Action** — no LLM, no third-party service

**Coverage:** `hours` · `location` · `parking` · `reservation` · `cancel` · `menu` · `allergies` · `vegetarian` · `halal` · `events`

**Why not an LLM:** The Assistant is self-contained and deterministic — no API keys, no rate limits, no third-party dependency. A keyword matcher delivers fast, predictable answers in ~200 lines of code, and stays under 50 ms.
---

## 📸 Screenshots

### Customer-Facing

![Homepage](./public/screenshots/public/01-homepage.jpg)
![Menu Grid](./public/screenshots/public/02-menu-grid.jpg)
![Menu Filtered](./public/screenshots/public/03-menu-filtered.jpg)
![Item Detail](./public/screenshots/public/04-item-detail.jpg)
![Reserve Form](./public/screenshots/public/05-reserve-form.jpg)

### Admin Dashboard

![Overview](./public/screenshots/admin/06-admin-overview.jpg)
![Reservations](./public/screenshots/admin/07-admin-reservations.jpg)
![Menu Management](./public/screenshots/admin/08-admin-menu.jpg)
![Login](./public/screenshots/admin/10-login.jpg)

### Documentation

![Portfolio Page](./public/screenshots/docs/portfolio-page.jpg)

---
## ✨ Features

### Customer-Facing

- 🍽️ **Menu browsing** with category filtering (4 categories, 12 dishes)
- 🔍 **Item detail pages** with dynamic routing and rich descriptions
- 📅 **Smart reservation engine** — auto-assigns the optimal table based on party size, time slot, and existing bookings (interval-overlap algorithm)
- 📧 **Email confirmation** on reservation (console provider in development)
- 💬 **WhatsApp integration** — floating button on every page
- 🌍 **7 languages** — Arabic, English, French, German, Spanish, Italian, Chinese — with automatic RTL/LTR direction switching
- 🎨 **Bilingual content** — menu items and categories have Arabic + English names, with graceful fallback in the other 3 locales
- 📖 **About page** — the story of Lumière, chef biography, values, and full-page storytelling in 7 locales
- 🤖 **Smart FAQ Assistant** — floating chat panel that answers common questions in all 7 languages. Zero download, zero external API, sub-50ms responses
- 🛒 **Shopping Cart & Delivery** — persistent Zustand cart, dynamic checkout, and order tracking (AED currency)
- 🔍 **Order Tracking** — secure, URL-driven page to track delivery status by Order ID or Email
- 🪑 **QR Table Ordering** — Scan a QR code at the table to open the menu and order directly.
- 💵 **Cash & Dine-In Payments** — Bypass Stripe for dine-in orders and instantly trigger the KDS via Cash payments.
- 📄 **PDF Receipts & Tickets** — Downloadable, branded A4 PDF receipts for customers, and high-contrast Kitchen Tickets for chefs.
- 📧 **Automated Emails** — beautifully branded React Email receipts sent automatically via Resend Webhooks
- 💳 **Stripe Payments** — secure Stripe Checkout with event-driven webhooks and inventory deduction
- ⭐ **Customer reviews** — star ratings with admin moderation
- 📢 **Admin Announcements** — Create manual alerts or auto-rules (e.g., low stock) that appear across the dashboard.
- ❓ **Interactive Help Guide** — A built-in user manual with step-by-step instructions for every feature.
- ⬆️ **Scroll-to-top button** — appears after 400px of scrolling, elegant fade-in
- 📱 **Fully responsive** — mobile-first design with three breakpoints

### Admin Dashboard

- 📊 **Dashboard overview** with real-time statistics
- 🤖 **Admin AI Co-Pilot (BYOK)** — A secure, floating AI assistant integrated into the dashboard. Admins can connect their own Google Gemini, OpenAI, or DeepSeek API keys (encrypted via AES-256-GCM) to get real-time business insights, analyze revenue, and receive strategic advice.
- 📦 **Order Management** — track delivery orders, update statuses (Paid → Preparing → Delivered), and audit log every change
- 👨‍🍳 Kitchen Display System (KDS) — Real-time order screen with audio alerts for chefs
- 🪑 **QR Table Ordering** — Generate printable QR codes for tables. Customers scan to order directly from their phones.
- 🖨️ **PDF Generation** — Server-side generation of A4 customer receipts and Kitchen Tickets.
- 💵 **Cash & Dine-In Payments** — Bypass Stripe for dine-in orders and trigger the KDS/Emails instantly via Cash payments.
- 📈 **Advanced Analytics** — Track Total Revenue, Total Orders, and Average Order Value (AOV) with interactive Recharts line and bar graphs.
- 📥 **Localized CSV Export** — One-click export of all financial orders to a UTF-8 Excel-compatible CSV, perfectly formatted in English or Arabic.
- 📅 **Reservations management** — status lifecycle: pending → confirmed → completed (or cancelled)
- 🍽️ **Menu management** — full CRUD with availability toggle, featured toggle, auto-slugs, and bilingual fields
- 📂 **Categories management** — with cascade-delete protection
- 🪑 **Tables management** — with reservation-history protection
- 👥 **Users management** — role-based access (ADMIN/STAFF) with three-tier safety rules
- ⭐ **Reviews moderation** — approve, reject, or delete customer reviews
- 📋 **Audit Log** — tracks every staff action (create/update/delete) with before/after diffs, severity levels (info/warning/critical), and filtering by entity or severity
- 📊 **Analytics Dashboard** — interactive donut and bar charts (Recharts) showing category distribution, price ranges, and featured balance
- 🔐 **Authentication** — Auth.js v5 with credentials, bcrypt hashing, JWT sessions
- 🌍 **Fully translated admin** — every label, button, and error message localized in 5 languages

### Engineering

- ⚡ **Server Components** — zero client JavaScript for static content
- 🔒 **Defense-in-depth security** — five layers from client to business rule
- ✅ **Zod validation** — cross-field refinements, per-locale error messages via schema factories
- 🎯 **Auto-scroll to first error** — reusable hook applied to all 6 forms for accessible validation UX
- 🌐 **Per-locale SEO** — 80-URL sitemap (16 pages × 5 locales), locale-aware robots.txt, hreflang links
- 🔄 **Auto-deploy** — one `git push` triggers full CI/CD pipeline
- 📱 **Responsive** — mobile-first with three breakpoints
- ♿ **Accessibility** — ARIA labels, semantic HTML, keyboard navigation, focus management

---

## 🏗️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Full-stack framework |
| **Language** | TypeScript 5 | Type safety across the stack |
| **Database** | PostgreSQL 17 (Neon) | Serverless relational database |
| **ORM** | Prisma 6 | Type-safe database client |
| **Validation** | Zod 4 | Runtime schema validation |
| **i18n** | next-intl 4 | 7-locale routing and messages |
| **Assistant** | Pure TS intent matcher | Zero-dependency FAQ chatbot |
| **AI** | Vercel AI SDK | Multi-provider LLM integration (BYOK) |
| **Styling** | Tailwind CSS 4 | Utility-first CSS with RTL support |
| **Auth** | Auth.js v5 (NextAuth) | Credential-based authentication |
| **Charts** | Recharts | Interactive analytics dashboards |
| **Payments** | Stripe | Checkout Sessions + Webhooks |
| **State Mgmt**| Zustand | Persistent shopping cart |
| **Email** | React Email | Transactional email templates |
| **Hosting** | Vercel | Serverless deployment with CDN |
| **Source Control** | GitHub | Version control and CI/CD |

---

## 🗺️ Architecture
```
Browser
│
├── Public pages → Server Components → Prisma → PostgreSQL
├── Reservation form → Server Action → Smart engine → Prisma
├── About page → Server Component → i18n messages
├── Smart Assistant → Server Action → Intent matcher → i18n messages
└── Admin dashboard → Auth.js + RBAC → Server Actions → Prisma
Deployment:
Git push → GitHub → Vercel Build → Production URL
```


### Key Architectural Decisions

- **Single codebase** — Next.js handles both frontend and backend
- **Server Components by default** — only interactive leaves become Client Components
- **Pure business logic** — `findBestTable()` has no knowledge of HTTP or the database
- **Server Actions over API routes** — for internal mutations
- **Route Handlers for external consumers** — `/api/menu/*` for third parties
- **Locale-prefixed routing** — every URL carries its language (`/en/menu`, `/ar/menu`)
- **Bilingual content strategy** — Arabic + English in the DB, with graceful fallback for FR/DE/ES
- **Schema factories** — Zod schemas receive a translator and return localized errors
- **Self-contained assistant** — Smart FAQ uses a pure TypeScript intent matcher. Deterministic, sub-50ms responses, works in all 7 locales.

---
## 📚 Project Documentation

This project was built in **21 documented phases**, each with a self-contained HTML portfolio page:

| Phase | Topic | Documentation |
|---|---|---|
| 1 | Foundation & Environment Setup | [Open](./public/portfolio/phase-01-foundation.html) |
| 2 | Data Modeling (Prisma Schema) | [Open](./public/portfolio/phase-02-data-modeling.html) |
| 3 | API Layer (Route Handlers) | [Open](./public/portfolio/phase-03-api-layer.html) |
| 4 | Frontend (Server Components) | [Open](./public/portfolio/phase-04-frontend.html) |
| 5 | Reservation Engine (Smart Logic) | [Open](./public/portfolio/phase-05-reservation-engine.html) |
| 6 | Email + WhatsApp Integration | [Open](./public/portfolio/phase-06-email-whatsapp.html) |
| 7 | Authentication (Auth.js v5) | [Open](./public/portfolio/phase-07-authentication.html) |
| 8 | Admin Dashboard (Full CRUD) | [Open](./public/portfolio/phase-08-admin-dashboard.html) |
| 9 | Deployment (Vercel + Neon) | [Open](./public/portfolio/phase-09-deployment.html) |
| 10 | Polishing & Production Readiness | [Open](./public/portfolio/phase-10-polishing.html) |
| 11 | Internationalization (5 locales) | [Open](./public/portfolio/phase-11-i18n.html) |
| 12 | Menu EN + About + UX Polish | [Open](./public/portfolio/phase-12-menu-about.html) |
| 13 | Italian + Chinese + Smart Assistant | [Open](./public/portfolio/phase-13-locales-assistant.html) |
| 14 | Stripe Checkout & Delivery | [Open](./public/portfolio/phase-14-stripe-checkout.html) |
| 15 | Order Tracking & Email Automation | [Open](./public/portfolio/phase-15-order-tracking.html) |
| 16 | Real-Time KDS & Live Alerts | [Open](./public/portfolio/phase-16-kds.html) |
| 17 | Advanced Analytics & CSV Export | [Open](./public/portfolio/phase-17-analytics.html) |
| 18 | QR Table Ordering & Cash Payments | [Open](./public/portfolio/phase-18-qr-ordering.html) |
| 19 | PDF Invoices & Kitchen Tickets | [Open](./public/portfolio/phase-19-pdf.html) |
| 20 | Production Hardening & CI/CD | [Open](./public/portfolio/phase-20-hardening.html) |
| 21 | Announcements & User Guide | [Open](./public/portfolio/phase-21-announcements.html) |
| 22 | Admin AI Co-Pilot (BYOK) | [Open](./public/portfolio/phase-22-ai-copilot.html) |

> **View on GitHub:** each HTML file renders as formatted source. **View on Vercel:** [open the latest phase](https://lumiere-nextjs-fullstack.vercel.app/portfolio/phase-15-order-tracking.html) to browse all phases as designed pages with sidebar navigation including architecture diagrams, code examples, and engineering rationale.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17+ (recommended: 20+)
- npm 9+
- A PostgreSQL database (Neon recommended)

### Installation

```bash
git clone https://github.com/myhifi/lumiere-nextjs-fullstack.git
cd lumiere-nextjs-fullstack

npm install

cp .env.example .env
# Fill in DATABASE_URL, DIRECT_URL, AUTH_SECRET

npx prisma migrate dev

npm run db:seed

npm run db:admin

npm run dev
```

Open http://localhost:3000 in your browser.

---
### Demo Access

For portfolio review, use this account to explore the full admin dashboard:

- **Email:** `demo@lumiere.com`
- **Password:** Please ask for it!

> ⚠️ **Demo mode:** This account is provided for portfolio review only. All changes are automatically reset every 6 hours to preserve the demo experience. The production admin account is not published.

---

## 🔐 Environment Variables

| Variable | Purpose | Required |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string (direct endpoint) | ✅ |
| `DIRECT_URL` | Direct connection for migrations | ✅ |
| `AUTH_SECRET` | JWT signing secret (64+ chars) | ✅ |
| `STRIPE_SECRET_KEY` | Stripe Secret Key (`sk_test_...`) | ✅ |
| `STRIPE_WEBHOOK_SECRET` | Stripe Webhook Signing Secret (`whsec_...`) | ✅ |
| `NEXT_PUBLIC_SITE_URL` | Public URL for OG images and sitemap | Optional |
| `EMAIL_PROVIDER` | `console` (dev) or `resend` (production) | ✅ |
| `RESEND_API_KEY` | Your Resend API key (re_...) | ✅ |
| `NEXT_PUBLIC_APP_URL` | Public URL for tracking links in emails | ✅ |

Generate `AUTH_SECRET` with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

```
---

## 📁 Project Structure

```
lumiere-nextjs-fullstack/
├── messages/                     # 5 translation files (ar, en, fr, de, es)
├── public/
│   ├── portfolio/                # 17 HTML portfolio pages
│   └── screenshots/              # Curated screenshots (public, admin, docs)
├── prisma/
│   ├── schema.prisma             # 8 models (incl. AuditLog, Review)
│   ├── migrations/               # Versioned migrations
│   ├── seed.ts                   # Seed script
│   └── data/                     # Seed data (categories, items, tables)
├── scripts/
│   ├── create-admin.ts           # Idempotent admin seeder
│   ├── update-categories.ts      # Backfill EN category names
│   ├── update-menu-items-en.ts   # Backfill EN menu item names
│   └── test-*.ts                 # Test scripts for pure functions
├── src/
│   ├── actions/                  # 6 Server Action files
│   ├── app/
│   │   ├── [locale]/             # Locale-prefixed routes
│   │   │   ├── (auth)/           # Login page (centered layout)
│   │   │   ├── (public)/         # Home, Menu, Reserve, Review, About
│   │   │   └── admin/            # Protected admin dashboard
│   │   ├── api/                  # Route Handlers
│   │   ├── layout.tsx            # Passthrough root layout
│   │   ├── not-found.tsx         # Bilingual root 404
│   │   ├── opengraph-image.tsx   # Dynamic OG image
│   │   ├── robots.ts             # Per-locale robots.txt
│   │   └── sitemap.ts            # Per-locale sitemap.xml
│   ├── components/               # React components (mostly Server Components)
│   ├── i18n/                     # next-intl config (routing, request, navigation)
│   ├── lib/
│   │   ├── auth/                 # bcrypt utilities
│   │   ├── email/                # Email subsystem (Strategy Pattern)
│   │   ├── hooks/                # useScrollToFirstError
│   │   ├── services/             # Pure business logic
│   │   ├── utils/                # Helpers (getLocalizedName, tError)
│   │   └── validations/          # Zod schemas (factories)
│   ├── types/                    # TypeScript augmentations
│   ├── auth.config.ts            # Edge-safe Auth.js config
│   ├── auth.ts                   # Node-only Auth.js config
│   └── proxy.ts                  # Route protection + i18n middleware
└── package.json
```

---
## 🧪 Testing

The project includes test scripts for pure business logic:

```bash
npx tsx scripts/test-assignment.ts    # 5 table-assignment scenarios

npx tsx scripts/test-validation.ts    # 7 Zod validation scenarios

npx tsx scripts/test-password.ts      # 5 bcrypt scenarios

npx tsx scripts/test-email.ts         # 5-locale email rendering
```

All scripts print pass/fail for each scenario and exit with a non-zero code on failure.

---

## 🛠️ Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server with webpack |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run db:seed` | Wipe + re-seed the database |
| `npm run db:admin` | Create/update admin + demo accounts |

---
- Deployed on **Vercel** with **Neon PostgreSQL** and **GitHub**
---

## 📄 License

**All Rights Reserved © 2026 Mohamed Yehia (`myhifi`).**

This repository is made publicly available strictly for **portfolio review, demonstration, and personal educational reference**. You may not copy, modify, distribute, sublicense, or use this codebase—in whole or in part—for any commercial or production purpose without prior written permission and a commercial license from the author.

---

## 👤 Author

**Mohamed Yehia (myhifi)**

- **GitHub:** [@myhifi](https://github.com/myhifi)
- **Live Project:** [lumiere-nextjs-fullstack.vercel.app](https://lumiere-nextjs-fullstack.vercel.app)

---

## 🙏 Acknowledgments

- Built as a portfolio project to demonstrate full-stack Next.js proficiency
- Deployed on **Vercel** with **Neon PostgreSQL** and **GitHub**
- Smart FAQ Assistant runs on a self-contained TypeScript intent matcher — no external AI APIs
- Food photography from **Unsplash**
- Language flags from **flagcdn.com**

---

<div align="center">

**⭐ If you find this project useful, please consider giving it a star! ⭐**

Made with ❤️ and TypeScript

</div>
