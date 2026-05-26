# LearnHub — Professional LMS Portal

LearnHub is a fully-featured Learning Management System (LMS) web application built for online academies. It provides a modern, responsive interface for students to browse and enroll in courses, track their progress, and learn from expert instructors — all backed by a real database and authentication system.

## Key Features

- **Homepage** — Hero section, category browser, featured courses, testimonials, FAQ, and CTA sections
- **Authentication** — Netlify Identity-powered registration, login, and password recovery
- **Student Dashboard** — Enrolled courses, progress tracking, activity feed, and upcoming assignments
- **Course Catalog** — 500+ courses with search, category, level, and price filtering
- **Admin Panel** — Manage students, courses, payments, and send announcements
- **Instructor Panel** — Upload lectures, manage students, answer Q&A, track progress
- **Payments** — Stripe, PayPal, JazzCash, and EasyPaisa support with pricing plans
- **Additional Pages** — About, Pricing, Contact, FAQ, Privacy Policy, Terms & Conditions
- **Dark theme** — Glass-morphism design with gradient accents throughout

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (React, SSR) |
| Styling | Tailwind CSS v4 |
| Database | Netlify Database (Postgres) + Drizzle ORM |
| Auth | Netlify Identity (`@netlify/identity`) |
| Hosting | Netlify |

## Getting Started

### Prerequisites

- Node.js 18+
- Netlify CLI (`npm install -g netlify-cli`)

### Installation

```bash
npm install
```

### Development

```bash
netlify dev
```

This starts the app at `http://localhost:8888` with Netlify's edge functions and Identity service emulated.

> **Note**: Authentication (login/register) requires deployment to Netlify — it does not work on localhost. Use `netlify dev` for the closest local experience, but test auth flows in a Netlify deploy preview.

### Build

```bash
npm run build
```

## Authentication Roles

- **student** — Default role assigned on signup
- **instructor** — Assigned manually via Netlify Identity dashboard; unlocks the Instructor Panel
- **admin** — Assigned manually via Netlify Identity dashboard; unlocks the Admin Panel

To assign admin or instructor roles: Netlify Dashboard → Identity → select user → edit Roles.

## Project Structure

```
src/
├── components/         # Shared UI components (Navbar, Footer)
├── lib/                # Auth utilities and Identity context
├── middleware/         # TanStack Start server middleware
├── routes/             # All pages and API routes
│   ├── api/            # REST API endpoints
│   ├── admin.tsx       # Admin panel
│   ├── courses.tsx     # Course catalog
│   ├── dashboard.tsx   # Student dashboard
│   ├── instructor.tsx  # Instructor panel
│   └── ...
db/
├── schema.ts           # Drizzle database schema
└── index.ts            # Database client
netlify/
├── database/migrations/  # Auto-generated SQL migrations
└── functions/            # Netlify serverless functions
```
