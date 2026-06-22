# TravelSync — Travel Planning & Booking Platform

A production-grade, role-based travel SaaS built with **Next.js 15 (App Router), React 19,
TypeScript, MongoDB/Mongoose, NextAuth v5, Zustand, Zod, Tailwind, Framer Motion and Recharts**.

> This repository is a **complete, runnable foundation** — the full architecture with the
> data layer, auth, core APIs, the trip-planner cost engine, an animated landing page and
> three role dashboards all wired up. The "Extend next" section lists the CRUD screens to
> build on top of this base (the patterns are all established below).

## Quick start
```bash
npm install
cp .env.example .env        # fill in MONGODB_URI, AUTH_SECRET, Cloudinary keys
npm run seed                # optional: seeds admin + demo data
npm run dev                 # http://localhost:3000
```
Seeded login: `admin@travelsync.app` / `Password123`

## Tech stack
| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 App Router, React 19, TypeScript |
| Styling | Tailwind CSS + CSS variables (light/dark), glassmorphism utilities |
| UI | shadcn-style primitives (`components/ui`), Framer Motion |
| Auth | NextAuth v5 (JWT sessions) + role-based middleware |
| DB | MongoDB + Mongoose (8 schemas, indexes, relationships) |
| Validation | Zod (shared client + server schemas) |
| State | Zustand (planner + UI), with `persist` |
| Charts | Recharts |
| Media | Cloudinary |

## Project structure
```
app/
  (auth)/login, register          # RHF + Zod auth forms
  api/
    auth/[...nextauth]            # NextAuth handler
    auth/register                # custom register endpoint
    destinations/                # GET list (search/filter/paginate) + POST
    destinations/[id]            # GET/PATCH/DELETE
    packages/                    # GET + POST
    bookings/                    # GET + POST (server-authoritative pricing)
    reviews/                     # GET + POST (recomputes aggregate rating)
  dashboard/traveler|agent|admin # three role dashboards
  layout.tsx, page.tsx, globals.css
components/
  landing/                       # navbar, hero, all marketing sections
  planner/cost-calculator.tsx    # live, interactive trip cost estimator
  dashboard/shell.tsx            # shared sidebar + StatCard
  providers/                     # session, theme, toaster, motion helpers
  ui/                            # button, card, input, skeleton
lib/
  db.ts                          # cached mongoose connection
  auth helpers, validations.ts (Zod), cost-calculator.ts (pure engine)
  cloudinary.ts, api.ts (response helpers), utils.ts
models/                          # User, Destination, Package, Booking, Review,
                                 # Wishlist, Notification, ActivityLog
store/                           # usePlannerStore, useUIStore
auth.ts, middleware.ts           # NextAuth config + route guards
scripts/seed.ts
```

## What's fully implemented
- **Auth**: register (bcrypt, role assignment, agent-approval flag), credentials login,
  JWT sessions with `role` baked into the token, logout, role-based route protection in `middleware.ts`.
- **Data layer**: all 8 Mongoose models with validation, indexes (incl. text search),
  relationships, timestamps, virtuals (e.g. `Package.finalPrice`), unique-review constraints.
- **APIs**: destinations (full search/filter/pagination), packages, bookings, reviews —
  with consistent `{ success, data | message }` envelopes and centralized error handling.
- **Cost engine**: `lib/cost-calculator.ts` is a pure, deterministic function used both by the
  live planner UI and the booking endpoint (the server never trusts a client-sent total).
- **Landing page**: animated hero, popular destinations, featured packages, the live cost
  calculator, why-choose-us, animated stats, reviews, newsletter, footer.
- **Dashboards**: traveler / agent / admin shells with role nav, animated entry, stat cards.

## Extend next (patterns already in place)
1. **Forgot/Reset password + email verification** — `User` already has the token fields and
   `lib/cloudinary.ts` shows the integration pattern; add `/api/auth/forgot` + `/reset` and a
   nodemailer helper using the `SMTP_*` env vars.
2. **Dashboard CRUD screens** — fetch the existing APIs and render tables/forms. Agent
   booking confirm/reject = `PATCH /api/bookings/[id]` (mirror the destinations `[id]` route).
3. **Wishlist + Notifications endpoints** — models exist; add `/api/wishlist` and
   `/api/notifications` following the same `auth()` + `connectDB()` pattern.
4. **Cloudinary upload widget** — use `next-cloudinary`'s `CldUploadWidget` with the
   `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`; store returned URLs in `images[]`.
5. **Admin analytics** — Recharts `AreaChart`/`BarChart` fed by Mongo aggregations on Booking.
6. **Booking receipt PDF** — generate from `booking.costBreakdown`.

## Notes
- Set a strong `AUTH_SECRET` (`openssl rand -base64 32`).
- The cost-engine constants (multipliers, hotel rates, tax) live at the top of
  `lib/cost-calculator.ts` — tune them in one place.
