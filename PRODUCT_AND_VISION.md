# Lost & Found — Product vision and technical roadmap

This document describes the direction for turning the original university project into a **multi-space lost-and-found platform** for campuses, neighborhoods, cafés, libraries, gyms, and other small communities. It complements the repository `README.md`, which should stay focused on setup and contribution basics.

---

## Problem

People lose things in **bounded places**: a dorm, a coworking floor, a gym locker room, a library study zone. Generic city-wide apps are noisy; a **single-building or single-campus** feed is easier to trust and faster to scan.

## Vision

**One product, many isolated “spaces.”** Each organization gets its own slice of the product: listings, claims, and notifications are scoped to that space. Users pick (or are invited to) the space they belong to—similar in spirit to Slack workspaces or Discord servers, but optimized for lost property workflows.

### Example space types

| Space type   | Typical use |
|-------------|-------------|
| Campus      | Dorms, lecture halls, buses |
| Library     | Reading rooms, stacks, study carrels |
| Café        | Tables, patio, pickup counter |
| Gym         | Lockers, courts, front desk |
| Housing     | Apartment building or HOA |
| Office      | Floors, meeting rooms |
| Community   | Neighborhood or town district |

Future work can **tune labels and steps** per type (e.g., “drop at front desk” for a library vs “post in #lost-found” for an office).

---

## Scalable functionality (product)

1. **Spaces (tenants)**  
   Each space has a name, slug, branding colors/logo, and optional rules text.

2. **Membership**  
   Users belong to one or more spaces (MVP: one primary space at signup; later: invites and multi-space).

3. **Scoped data**  
   Lost/found items, claims, and admin queues are always filtered by `space_id` (or equivalent).

4. **Roles**  
   Keep **user** vs **space admin** (and optional **super-admin** for you as the platform owner).

5. **Customization hooks**  
   Per space: contact URL, hours, pickup location text, optional categories (keys, IDs, electronics).

6. **Discovery**  
   Join via link (`/join/acme-library`), QR on a poster, or search (later).

The codebase now includes a **frontend-only “space type” preference** (local storage) so the UI can evolve before the backend is migrated. Wire this to the API when spaces exist in the database.

---

## Deployment (budget-friendly / free tiers)

These are common choices when **cost must be zero or near-zero** at small scale:

| Layer        | Free-tier friendly options | Notes |
|-------------|----------------------------|--------|
| Frontend    | **Cloudflare Pages**, **Netlify**, **Vercel** | Connect Git; build `npm run build`; set `base` if not at domain root. |
| Backend     | **Railway** (trial credits), **Render** free web service, **Fly.io** free allowance | PHP needs a container or native runtime; many teams **migrate API to Node/Serverless** for simpler hosting. |
| Database    | **Supabase** (Postgres), **Neon** (Postgres), **PlanetScale** (MySQL) | Generous free tiers; use one DB with a `space_id` on every tenant-owned row. |
| Files       | **Cloudflare R2**, **Supabase Storage**, **S3** free tier | Store item photos outside the web root. |
| Email       | **Resend**, **SendGrid** free tier | For verification and notifications. |

**Important:** The current app was built with **PHP + MySQL** and paths like `./Backend/...`. Moving to managed hosting usually means either **Docker + PHP** or **rewriting APIs** (recommended long-term) to a single stack (e.g., Node + Postgres on Render).

---

## Database direction

**Short term:** keep MySQL/MariaDB if you stay on PHP hosting.

**Medium term:** move to **Postgres** (Supabase/Neon) with tables such as:

- `spaces`, `users`, `space_members`, `items`, `claims`, `messages`, `notifications`

Every tenant-owned row includes **`space_id`** and indexes on `(space_id, created_at)` for listing pages.

---

## Tech stack evolution

| Current | Suggested evolution |
|---------|---------------------|
| React (Vite) + MUI | Keep; centralize **theme** and layout. |
| PHP session + cookies | Replace with **JWT or session cookies** from a single API domain; **HTTPS only**. |
| Hash routing (`#/`) | Prefer **BrowserRouter** + server rewrite rules when deploying static hosting. |
| Flat PHP files | **One API layer** (REST or tRPC) with validation and auth middleware. |

No requirement to change everything at once: **ship UI + space model on the client**, then **add `space_id` to APIs**, then **migrate DB**.

---

## What changed on branch `feature/startup-vision-ui`

- **Visual redesign:** dark, glass-style shell, richer hero, and clearer hierarchy aimed at a “serious product” feel.
- **Space type selection** at registration (stored locally until backend supports spaces).
- **Space switcher** in the app bar (local persistence).
- This document as the **single place** for product and infrastructure notes.

---

## Next implementation steps (engineering)

1. Add `spaces` and `space_id` to the real backend and migrate existing rows to a default space.  
2. Pass `space_id` (or slug) on every item/claim API call; enforce on the server.  
3. Replace hash routes with history API + static fallback.  
4. Add org signup: create space + first admin in one flow.  
5. Optional: subdomain per space (`acme.yourdomain.com`) once DNS and SSL are automated.

---

## Brand note

The UI uses a distinctive font pairing and depth cues (layered gradients, soft shadows) to feel **trustworthy and modern**—appropriate for a portal where people share photos and location hints.
