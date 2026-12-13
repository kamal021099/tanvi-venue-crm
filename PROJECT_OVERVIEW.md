# Project Overview — Venue Bookings (tanvi-venue-crm)

_Recorded 2026-12-14. Founder-skill outputs live in `founder/`._

## What it is
A phone-first **demo CRM for Indian banquet halls / wedding venues**. It replaces the paper register, phone calls and WhatsApp threads a venue manager uses to run bookings. It is a **sales demo to show venue owners**, not a production product: all data is mock, stored in the browser (localStorage; uploaded photos in IndexedDB). No backend, no login.

Demo venue: *Shubh Mangal Banquets, Kanpur* (fictional), with two spaces: Rajmahal Hall (AC, 400 guests) and Moti Bagh Lawn (900 guests).

## Problem it addresses
- Double bookings / clashes when two families are "pencilled" for the same date and slot.
- Verbal holds that never expire, so dates stay blocked.
- Quotes assembled by hand and lost in WhatsApp; staff discounts given without owner approval.
- Advance and balance tracking scattered across notebooks.
- Families can't visualise the halls, decor or menu while talking to staff.

## Core features
| Area | Behaviour |
|---|---|
| Home | Today's events, expiring holds, calls due, discount approvals (owner), money due |
| Calendar | Month view per hall, status colours, clash markers, tap a free slot to hold |
| New quote | Hall + slot, per-plate menu with minimum plates, extras, discount, optional GST, live total, hold date |
| Bookings | Pencil / confirmed / past / cancelled, search |
| Enquiries | Leads with source, next-call date, call and WhatsApp buttons, "Quote & hold", mark lost |
| Dues | Balance per event, progress, payments with receipt numbers, WhatsApp receipt with cancellation terms |
| Show client | Full-screen tablet showcase: Hall → Decor → Menu → Add-ons → Selection, price toggle, live estimate, carries into quote |
| Settings | Rate card, photo upload, staff discount cap, pencil hold days, GST, cancellation terms, reset demo |

Business rules: owner vs staff roles; staff discounts over the cap need owner approval; pencil holds auto-expire (extendable); confirmed slots cannot be re-held; quotes are price-locked snapshots so later rate changes do not alter sent quotes.

## Tech stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Zustand (state) · idb-keyval (photos) · date-fns · lucide-react. Run with `npm run dev`. (Per AGENTS.md, this Next.js has breaking changes; consult `node_modules/next/dist/docs/` before changing framework code.)

## Code map
- `src/app/` — routes: `/`, `calendar`, `new`, `bookings`, `enquiries`, `dues`, `showcase`, `settings`
- `src/components/` — `AppShell` (nav), `BookingSheet`, `PhotoManager`, `PrintArea`, `Visual`, `ui`
- `src/lib/` — `types`, `store` (Zustand + persistence), `pricing` (quote/dues maths), `seed` (mock data, dates relative to today), `messages` (WhatsApp text), `photos`, `utils`

## Status (git)
3 commits: demo build → client showcase → free-licence sample photos. Working tree has uncommitted UI-polish edits across the main pages, `AppShell`, `ui.tsx`, `globals.css`.

## Known limits / open questions
- No backend, auth, multi-user sync, or real WhatsApp API (uses wa.me links).
- Single venue; no GST invoicing, staff/vendor management, or reporting.
- Commercial model, target customer and pricing are **not yet defined** — the founder skills below make explicit assumptions.
