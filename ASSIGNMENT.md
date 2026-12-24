# KrishiHaat — Assignment Brief

> **RECONSTRUCTED COPY.** The original `ASSIGNMENT.md` was not found anywhere on disk,
> in git history, or inside the project zips. This brief was rebuilt from the student's
> own instructions plus the mandated stack visible in the codebase. Items marked
> **[ASSUMPTION]** are inferred — verify them against the official course brief and
> edit this file if they differ. This file is the working source of truth for the
> finishing pass (audit → UI → seed → test/docs).

## 1. Overview

KrishiHaat is a **farm-to-home harvest pre-order platform** for Bangladesh. Farmers
("operators") publish upcoming harvest **batches** of a **crop**; buyers pre-order by
kilogram before harvest and pay online. Harvest happens on a future date, then the
batch is dispatched and delivered.

Deliverable: a working full-stack application in two repositories —
`krishihaat-client` (web app) and `krishihaat-server` (REST API) — plus documentation
and realistic seed data.

## 2. Mandated stack (do not replace)

**Client — `krishihaat-client`**
- Next.js (App Router), TypeScript
- Tailwind CSS + DaisyUI
- BetterAuth running inside Next.js, with the **JWT plugin** (tokens verified by the server via the client's JWKS endpoint)
- Motion (framer-motion successor) for animation
- sonner for toasts
- recharts for dashboard charts

**Server — `krishihaat-server`**
- Express + TypeScript, **modular pattern** (route / controller / service / model per module)
- Mongoose ODM; MongoDB database name: **`Krishihat`**
- Verifies JWTs obtained from the client's `/api/auth/jwks`
- SSLCommerz **sandbox** for payments
- Google Gemini for the AI assistant

## 3. Functional requirements

### 3.1 Authentication & roles
- [ ] Email/password sign-up and sign-in via BetterAuth (client) — no custom auth.
- [ ] Three roles: **admin**, **operator**, **user** (buyer). Role stored on the user and carried in the JWT.
- [ ] Private routes (dashboards) are protected client-side **and** survive a hard reload.
- [ ] Unauthenticated request to a protected API → **401**. Authenticated but wrong role → **403**. Both surfaced to the user as friendly messages (toast), never a raw crash or browser alert.

### 3.2 Catalog: crops & batches
- [ ] Crops grouped by category; batches show crop, district, farm/operator, harvest date, price/kg, available kg, status.
- [ ] Batch detail page with order placement.
- [ ] Status lifecycle: `open` → (harvest) → `dispatched` → `delivered`; plus cancellation where applicable **[ASSUMPTION: exact enum values as implemented in `order.model.ts` / `batch.model.ts`]**.

### 3.3 Search, filter, sort, pagination
- [ ] **Search** by keyword (crop/title/district).
- [ ] **Filter** by category, district, status, price range as appropriate.
- [ ] **Sort** (price, harvest date, newest, etc.).
- [ ] **Pagination** (page size + page controls) on batch/crop listings and admin lists.
- [ ] All of the above work on the server or client consistently and are reflected in the UI state.

### 3.4 Order flow & payment
- [ ] Buyer places an order → order created (pending) → redirected to **SSLCommerz sandbox** → payment success/failure/cancel callbacks recorded → order status updated.
- [ ] Payment records stored (`Payment` model) with transaction id / validation id.
- [ ] Operator and admin can view/update order status; buyer sees order history.
- [ ] **Overselling protection:** ordering more than `availableKg` must be impossible — enforced atomically on the server (conditional decrement), including concurrent orders. `availableKg` must never go negative.

### 3.5 Dashboards & charts
- [ ] Separate dashboard areas for **user**, **operator**, **admin** with role-based access control on each route.
- [ ] Stats visualized with **recharts** (e.g. sales, orders, stock) — not only numbers.
- [ ] Operator: manage own batches (create/edit/status). Admin: manage all batches, users/roles, transactions. User: orders, payments, profile. **[ASSUMPTION: exact pages as laid out under `src/app/dashboard/`]**

### 3.6 AI assistant
- [ ] Gemini-powered chat/assistant usable by signed-in users (module exists under `server/src/modules/ai`), with graceful error handling if the API key is missing.

## 4. UI/UX requirements

### 4.1 Design system (one consistent farm theme)
- [ ] A single, self-designed **farm-themed** visual language: consistent heading style, button style, spacing scale, and **status badge colors** across every page.
- [ ] Clean, good contrast (readable text/background pairs); original design — not copied from any website.

### 4.2 Responsive layout
- [ ] Works on **mobile, tablet, and desktop**.
- [ ] Data **tables become cards or scroll cleanly** on mobile — no broken/overflowing layouts.

### 4.3 Global chrome
- [ ] **Navbar** with a working **dropdown** (categories and/or user menu) and mobile menu.
- [ ] **Footer** containing: tagline, quick links, categories, contact info, current **year**, and social links including the **new X logo**.

### 4.4 Motion
- [ ] Entrance / scroll-reveal animation on the **hero** and on **batch cards** (Motion library).
- [ ] Cards and their images are **equal size** (consistent aspect ratio, no layout jump).

### 4.5 State & feedback polish
- [ ] **Loading skeletons** for data-heavy views.
- [ ] **Empty states** for every list (no results, no orders, no batches…).
- [ ] **Confirmation modals** for destructive/important actions (delete, status change, logout where appropriate).
- [ ] **Toasts** (sonner) for success/error feedback.
- [ ] **404 page** with a farm illustration.
- [ ] **No browser alerts** — zero uses of `alert()`, `confirm()`, `prompt()`.

## 5. Seed data (`krishihaat-server/src/scripts/seed.ts`)

- [ ] Seed runs with `npm run seed`-style invocation via `src/scripts/seed.ts` and is **idempotent**: updating existing records must **not create duplicates**, and a second run must be safe.
- [ ] Data set (at minimum, matching what the platform needs for a demo) **[ASSUMPTION: quantities as currently implemented — 8 crops across categories, 2 operators, 1 buyer, ~13 batches spanning open/dispatched/delivered, orders + payments]**:
  - [ ] Crops across multiple categories (Fruit, Rice & Grain, Honey & Dairy, Fish, Vegetable, Spice).
  - [ ] Operator accounts (role `operator`) and buyer account (role `user`), all `isVerified`.
  - [ ] **An admin account** so the admin dashboard can be demonstrated. **[ASSUMPTION]**
  - [ ] Batches in all statuses with realistic districts, harvest dates (past for dispatched/delivered), prices, and partially sold stock.
  - [ ] Orders and payments covering the different order/payment statuses.
- [ ] **Every image URL must be a free-license photo that actually matches the crop** (e.g. Wikimedia Commons / similar), and **every URL must be verified to load (HTTP 200)**. No `placehold.co` placeholders.
- [ ] **Before running:** show exactly what will change in the database (inserts/updates per collection). **Never delete data without asking.**

## 6. Documentation (README.md per repo)

Each repository gets a `README.md` containing **[ASSUMPTION: standard course template]**:
- Project title + short description
- Features list
- Tech stack
- Prerequisites and step-by-step **setup/run instructions** (install, env, dev, build)
- **List of environment variables by name only** — never values; passwords and secrets stay as placeholders (`YOUR_PASSWORD_HERE`) or in `.env`
- **Live URL placeholder** (e.g. `https://your-app.vercel.app` — TBD)
- **Admin credentials placeholder** (TBD)
- Database name (`Krishihat`) and how to run the seed script

## 7. Repo hygiene & workflow rules

- [ ] **Never print, commit, or hardcode anything from `.env` files.** `.env` stays in `.gitignore` in both repos; no secrets in source, README, or commit messages.
- [ ] One **small, descriptive git commit after each real change** — no history rewriting, no empty/filler commits.
- [ ] **Both projects build cleanly** (`next build` and `tsc`) with zero errors.
- [ ] Manual verification pass: roles, 401/403, search, filter, sort, pagination, full order flow, overselling protection, reload on private routes.
- [ ] Report honestly what could not be tested (e.g. live payment gateway, real Gemini key, deployed environments).

## 8. Deliverables

1. `krishihaat-client` — polished, responsive, animated UI per Section 4; clean build; README.
2. `krishihaat-server` — modular API per Sections 3–4; seed script per Section 5; clean build; README.
3. Seeded `Krishihat` database with verified real crop images.
4. Git history of small, meaningful commits in both repos.
