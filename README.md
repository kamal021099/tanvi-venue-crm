# Venue Bookings — demo

A phone-first demo for banquet halls: pencil holds that expire, clash warnings, quotes on WhatsApp, and advance/dues tracking with receipts.

**This is a UI demo for venue conversations.** All data is mock data stored in the browser's `localStorage` (uploaded photos go to the browser's IndexedDB, since localStorage is too small for images). There is no backend and no login. Don't put real client data in it.

## Run

```bash
npm install
npm run dev
# open http://localhost:3000 — phone layout below 1024px, sidebar layout above
```

## Design

Colours, type, components and accessibility rules are in [design-system/tanvi-venue-crm/MASTER.md](design-system/tanvi-venue-crm/MASTER.md). The palette is "Mulberry & Saffron", set as role tokens in `src/app/globals.css`.

## What's in the demo

| Screen | What it shows |
|---|---|
| Home | Today's events, pencil holds about to expire, calls due, discount approvals (owner), money due |
| Calendar | Month view per hall, colour-coded by status, ⚠ marker on clashes, tap a free slot to hold it |
| New (+) | Quote builder: hall + slot, per-plate package with minimum plates, extras, discount, optional GST, live total → hold date |
| Bookings | Upcoming / pencil / past / cancelled, search |
| Enquiries | Leads with call-back dates, call/WhatsApp buttons, "Quote & hold", mark lost |
| Dues (wallet icon) | Balance due per event with progress bar, recent payments with receipt numbers |
| **Show client** (saffron button) | Full-screen, tablet-friendly showcase for families: Hall → Decor → Menu → Add-ons → Your selection, with big image cards, availability for their date, a price on/off switch and a live estimate. **Create quote** carries the selection into the quote form. |
| Settings (gear) | Rate card (halls, packages, decor & add-ons) with descriptions and **photo upload** for the showcase, staff discount limit, pencil hold days, GST, cancellation terms |

### Things to try in a demo

1. **Show a family the options.** Tap *Show client* on a tablet, pick a hall, decor, menu and add-ons, then *Create quote*. Upload the venue's own photos in Settings first — until then each item shows a styled placeholder.
1. **Owner vs staff.** Switch to *Staff view*, create a quote with a discount above 5% → it goes to the owner for approval. Switch back to *Owner view* → approve it on Home.
2. **Pencil → confirmed.** Open a pencil booking → *Take advance & confirm* → send the receipt on WhatsApp (includes cancellation terms and asks the client to reply "Agreed").
3. **Clashes.** On the calendar, 9 days from today Rajmahal Hall evening is pencil-held by two families. A confirmed slot can't be held again.
4. **Expiry.** Holds auto-release after their expiry date when the app opens. *Extend hold 3 days* pushes it out.
5. **Price lock.** Change a price in Settings — old quotes keep the price they were sent at.
6. **Reset.** Settings → *Reset demo data*. Mock dates are generated relative to today, so the demo always looks current.

## Code map

```
src/lib/types.ts      data model
src/lib/seed.ts       mock venue (fictional "Shubh Mangal Banquets", Kanpur)
src/lib/store.ts      Zustand store persisted to localStorage — the only place data is read/written
src/lib/pricing.ts    quote totals, paid, due
src/lib/messages.ts   WhatsApp quote and receipt text
src/lib/photos.ts     photo compression + IndexedDB storage
src/app/showcase      client-facing catalogue
src/components/       app shell, booking sheet, print layout (quote/receipt PDF via browser print), UI kit
src/app/*             screens
```

Swapping `store.ts` for API calls (Postgres + phone-OTP auth) is the path to a real pilot.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Zustand · date-fns · lucide-react

## Sample photos

The showcase uses free-licence sample photos until the venue uploads its own (Settings → photos per item). Each card is labelled "Sample photo" so families aren't misled.

- [Unsplash](https://unsplash.com/license) — free under the Unsplash License (`images.unsplash.com`)
- [WordPress Photo Directory](https://wordpress.org/photos/) — CC0 (`pd.w.org`)

URLs live in `src/lib/seed.ts` (`stock: [...]`). They are resized through Next.js image optimisation (allowed hosts in `next.config.ts`). If a URL stops working the card falls back to the next photo, then to the placeholder art.
