# AGENTS.md — LearnHub LMS Architecture Guide

This document is for AI agents working on this codebase. Read it before making changes.

## Project Overview

LearnHub is a TanStack Start SSR application deployed on Netlify. It's a Learning Management System with role-based access (student, instructor, admin), database-backed course data, and Netlify Identity for auth.

## Framework: TanStack Start

- **Routing**: File-based routes in `src/routes/`. Each file exports a `Route` created with `createFileRoute(path)`.
- **SSR auth**: Use `beforeLoad` in `createFileRoute` to redirect unauthenticated users server-side.
- **API routes**: Server-side HTTP handlers live in `src/routes/api/` using `server.handlers` property on `createFileRoute`.
- **Server functions**: `createServerFn` from `@tanstack/react-start` for RPC-style server calls from client components.

## Authentication: Netlify Identity

- Package: `@netlify/identity` — NEVER use `netlify-identity-widget` or `gotrue-js`.
- Browser auth: `login()`, `signup()`, `logout()`, `requestPasswordRecovery()` from `@netlify/identity`.
- Server auth: `getUser()` from `@netlify/identity` reads the `nf_jwt` cookie — no manual JWT parsing.
- Context: `src/lib/identity-context.tsx` provides `useIdentity()` hook with `{ user, ready, logout }`.
- Server util: `src/lib/auth.ts` exports `getServerUser` — a server function wrapping `getUser()`.
- Callback handler: `src/components/CallbackHandler.tsx` — mounted in `__root.tsx`, handles all auth token hashes.
- ⚠️ Auth does NOT work on localhost. Deploy to Netlify for testing.

## Database: Netlify Database + Drizzle ORM

- Schema: `db/schema.ts` — all table definitions. Edit then run `npx drizzle-kit generate`.
- Client: `db/index.ts` — `import { db } from './db/index.js'` (note: `.js` extension required in TS ESM).
- Migrations: auto-generated in `netlify/database/migrations/`. NEVER edit applied migrations.
- Key tables: `courses`, `lessons`, `enrollments`, `lessonProgress`, `payments`, `reviews`, `announcements`.
- NEVER run `drizzle-kit migrate` or `drizzle-kit push` — Netlify applies migrations automatically.

## Role System

Roles are stored in `user.roles` (from Netlify Identity `app_metadata.roles`):
- `student` — assigned automatically via `netlify/functions/identity-signup.mts` on signup
- `instructor` — assigned manually in Netlify dashboard
- `admin` — assigned manually in Netlify dashboard

## Styling Conventions

- Tailwind CSS v4 with custom CSS variables in `src/styles.css`.
- Dark background: `bg-gray-950` (almost black).
- Glass cards: `glass` class (see styles.css).
- Primary buttons: `btn-primary` class (indigo gradient with glow).
- Gradient text: `gradient-text` (purple) or `gradient-text-blue` (blue-purple).
- Card hover: `card-hover` for lift effect on hover.

## Key Directories

```
src/routes/          # All pages and API endpoints
src/components/      # Navbar, Footer, CallbackHandler
src/lib/             # auth.ts, identity-context.tsx
src/middleware/       # identity middleware for server functions
db/                  # Drizzle schema + client
netlify/functions/   # Netlify Functions (identity webhooks)
netlify/database/    # Auto-generated migrations
```

## Adding New Pages

1. Create `src/routes/pagename.tsx`
2. Export `Route = createFileRoute('/pagename')({ component: ... })`
3. Add link to `Navbar.tsx` if it should appear in navigation
4. Use `beforeLoad` for protected routes

## Schema Changes

1. Edit `db/schema.ts`
2. Run `npx drizzle-kit generate`
3. Commit the new migration file in `netlify/database/migrations/`
4. Do NOT run drizzle-kit push or migrate
