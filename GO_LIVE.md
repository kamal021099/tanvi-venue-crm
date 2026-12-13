# Go-live checklist — Venue Bookings

_Written 2026-12-14. Sales model: cold calls, in-person demo, founder sets each venue up by hand. Prices are approximate; check them before you buy._

## The stack (decided)

| Need | Choice | Why | Rough cost |
|---|---|---|---|
| App hosting | **Vercel Pro**, functions pinned to Mumbai (`bom1`) | Made for Next.js, zero server admin. The free Hobby plan is not allowed for commercial use. | ~$20/month |
| Database | **Supabase Postgres, Mumbai region (ap-south-1), Pro plan** | Postgres + login + file storage + backups in one place. Data stays in India (helps the trust objection). The free plan pauses idle projects and has no backups, so don't run paying venues on it. | ~$25/month |
| Login | **Supabase Auth, email + password** | You create every account yourself during setup, so no sign-up page is needed. Phone OTP comes later (needs an SMS provider and DLT registration in India). | included |
| Photos | **Supabase Storage** (replaces IndexedDB) | Photos survive a lost phone and show on every device. | included |
| Scheduled jobs | **Supabase pg_cron** or Vercel Cron | Expire pencil holds and send reminders even when nobody has the app open. | included |
| Errors | **Sentry** (free tier) | You hear about crashes before the owner calls you. | free |
| Uptime | **UptimeRobot / Better Stack** (free tier) | Alert to your phone if the site goes down. | free |
| Domain | a `.in` or `.com` | e.g. `app.<brand>.in` for venues, `demo.<brand>.in` for sales calls | ~Rs 800/year |
| WhatsApp | keep `wa.me` links | Free and already built. The official Business API waits until venues ask for automatic messages. | free |
| Collecting your fees | **UPI / bank transfer + GST invoice** at first; Razorpay subscriptions once you pass ~10 venues | Manual setup means manual billing is fine early on. | ~2% per payment on Razorpay |

Total fixed cost: about **Rs 4,000/month** before the first venue, so about 3 paying venues at Rs 1,499 cover it.

---

## Phase 0: sell before you build (already in `founder/launch.md`)
- [ ] Commit the current UI work and deploy the **demo as it is** to `demo.<brand>.in` so you can show it on calls and send the link.
- [ ] Cold-call list: 20 Kanpur venues (name, owner, phone, halls, current method).
- [ ] Ask for the **Rs 500 founding-venue token**. Go-ahead line: 4 of 20 pay.
- [ ] Only start Phase 1 when the line is met (or 2 to 3 tokens and you decide to continue).

## Phase 1: backend (the real product)
**Data model**
- [ ] Read `node_modules/next/dist/docs/` for Next 16 server actions, route handlers and `proxy` (formerly middleware) before writing server code.
- [ ] Create tables in Supabase: `venues`, `profiles` (user → venue, role owner/staff), `halls`, `menu_packages`, `extras`, `settings`, `bookings`, `payments`, `enquiries`, `photos`, `audit_log`. Every table except `venues` gets a `venue_id`.
- [ ] **Row Level Security on every table**: users see only rows for their own venue. Test it with two venues before going live.
- [ ] Database-level double-booking guard: a unique partial index on `(hall_id, date, slot)` where status = confirmed. The database must refuse a second confirmed booking even if two staff press save at the same moment.
- [ ] Receipt numbers from a per-venue sequence in the database, not generated in the browser (no duplicates, no gaps).
- [ ] Store money as integer rupees or paise, never floats.
- [ ] Store dates as `date` and treat the business day as **Asia/Kolkata**: the server runs in UTC, so check every place that uses `ymd()`/`new Date()`.

**Wiring the app**
- [ ] Replace the localStorage/Zustand persistence in `src/lib/store.ts` with Supabase calls. The actions are already one place, so the pages should mostly stay the same.
- [ ] Move business rules to the server: the staff discount cap / owner approval, "confirmed slots cannot be re-held", and price-locked quote snapshots. The UI check alone can be bypassed.
- [ ] Pencil expiry as a scheduled job (replaces `releaseExpiredPencils` on page load).
- [ ] Photos: upload to Supabase Storage, compress on the phone before upload.
- [ ] Remove the role switcher, `resetDemo` and seed data from the production build. Keep them only on the demo site (environment flag `NEXT_PUBLIC_DEMO=1`).
- [ ] Login page, logout, "forgot password". Owner can see the staff list; you create and remove staff accounts.
- [ ] `audit_log`: who created, changed, cancelled or discounted what, and when. Owners will ask "who gave this discount?".

**Trust features (answer the panel's top objection)**
- [ ] "Download my data": every booking, payment and enquiry as Excel/CSV, from Settings.
- [ ] Printable register: month view as a PDF, so the owner can keep a paper copy.
- [ ] Confirm Supabase daily backups are on; do one **test restore** into a scratch project before the first venue goes live.

**Phone reality**
- [ ] Make it a PWA (installable icon, home-screen launch).
- [ ] Graceful slow/no internet: clear "not saved, retry" state; never show a booking as saved when it isn't.
- [ ] Test on a cheap Android phone over 3G/4G, not only on your laptop.

**Quality**
- [ ] Unit tests for `src/lib/pricing.ts` (totals, GST, minimum plates, discounts, dues). A wrong bill ends the relationship.
- [ ] `npm run build` and `npm run lint` pass with no errors.
- [ ] Sentry wired in; uptime monitor on `app.` and `demo.`.
- [ ] Separate Supabase projects for **dev** and **prod**; secrets only in Vercel environment variables, never in git.

## Phase 2: your setup toolkit (because you onboard by hand)
- [ ] An internal **admin page** (or script) only you can open: create venue → create owner + staff logins → copy the halls/menu/extras template.
- [ ] **CSV import** for existing bookings and advances, so a register can be loaded in an hour, not a day.
- [ ] Setup checklist per venue: halls and slot prices · menu packages and minimum plates · extras · cancellation terms · GST on/off · pencil-hold days · staff discount cap · photos · all future bookings entered · **cross-check against the paper register with the owner** · staff logins tested on their own phones.
- [ ] A 1-page printed "how to" in Hindi and English for staff (hold a date, take an advance, send a receipt).
- [ ] Your support number on WhatsApp Business, shown inside the app.

## Phase 3: legal and money
- [ ] Decide the business form (sole proprietor is fine to start). Business bank account.
- [ ] Talk to an accountant about GST: registration is mandatory past Rs 20 lakh turnover for services, but registering early lets you give GST invoices, which some venues want.
- [ ] Privacy policy + terms of service on the site. India's **DPDP Act** applies: you hold wedding families' names and phone numbers. Say what you collect, why, where it's stored (India), and how to delete it.
- [ ] A one-page pilot/subscription agreement: price, free month, who owns the data (the venue), what happens on cancel (they get an export, you delete after 30 days).
- [ ] Invoice template and a sheet tracking who has paid.

## Phase 4: launch day per venue
- [ ] Go-live in the **off-season**, never in the week before a wedding date.
- [ ] Run paper and app side by side for 2 weeks.
- [ ] Check in on day 1, day 3, day 7, day 14 (metrics in `founder/launch.md`).
- [ ] After 30 days: convert to paid Rs 1,499/month or learn why not.

## Later (not needed to go live)
Phone OTP login · WhatsApp Business API automatic reminders · multiple venues per owner · reports · Hindi UI · Razorpay auto-billing · offline-first sync.
