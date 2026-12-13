# Board brief: Venue Bookings

Idea file below. Some answers are assumptions made by the assistant because the founder was not available to ask; the board should treat those as open questions, not facts.

# Venue Bookings (working name; repo: tanvi-venue-crm)

- What it is: A phone-first booking CRM for banquet halls and wedding lawns: pencil holds that auto-expire, clash warnings, quotes sent on WhatsApp, advance/dues tracking with receipts, and a "Show client" tablet showcase of halls, decor and menus. Today it is a demo with mock data in the browser (no backend, no login).
- Who it is for: Owner-managed banquet halls / wedding lawns in Indian tier-2 and tier-3 cities (demo venue is in Kanpur, UP), with 1-3 halls, a small staff, and bookings run on paper registers, calls and WhatsApp. (ASSUMPTION: the user has not stated the target customer; this is inferred from the demo.)
- What it sells, at what price: Software subscription per venue. (ASSUMPTION, not decided by the user: roughly Rs 1,500-2,500 per month per venue, or a one-time setup fee plus a yearly plan. To be tested by /founder-pricing.)
- Where and how: Sold by in-person demos to venue owners using the app on a phone/tablet, with WhatsApp follow-up; delivered as a web app. Needs a real backend, login and multi-user sync before it can be sold. (ASSUMPTION: channel inferred from README, "UI demo for venue conversations".)
- Budget and constraints: Unknown. Solo founder building with Next.js; no stated budget or timeline. Currently a front-end-only demo.

## Product detail
Screens: Home (today's events, expiring holds, calls due, discount approvals, money due), Calendar (month per hall, status colours, clash markers), New quote (hall+slot, per-plate menu with minimum plates, extras, discount, GST, live total), Bookings, Enquiries (source, next-call date, call/WhatsApp buttons), Dues (balances, payments, receipt numbers, WhatsApp receipt with cancellation terms), Show client (tablet showcase with photos, price toggle, live estimate), Settings (rate card, photos, staff discount cap, hold days, GST, cancellation terms).
Rules: owner vs staff roles; staff discounts above the cap need owner approval; pencil holds auto-expire; confirmed slots cannot be double-held; quotes are price-locked snapshots.
Status: working demo, 3 commits, mock data, localStorage/IndexedDB only, WhatsApp via wa.me links (no API). Single venue, no invoicing, no reporting.
No traction, customers, revenue or competitor research exists yet.
