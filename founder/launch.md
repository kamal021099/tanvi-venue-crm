# Launch plan: Clash-Free Calendar (Venue Bookings)

Target launch: **Mon 2027-03-15** (assumption; chosen for the off-season the panel asked for; today is 2026-12-14). Owners: "F" = founder (the only person right now).

## 1. The test before the big costs
**A founding-venue test, paid up front, run before building the full backend.** Cheapest real signal here is a small paid commitment, not a free trial (free trials flatter: the panel's "buy" was mostly free-pilot signups).
- Pitch 20 owner-operators of single halls in Kanpur in person (Jan 4 to Feb 12; wedding season, so only short 15-minute visits, no setups).
- Ask for a refundable **Rs 500 token** to hold one of 5 founding spots (token credited to the first invoice; refund on request).
- **Success line (written now):** at least **4 of 20** pay the token, and at least 2 of them agree to be a named pilot. Panel said 45% would start a free pilot (upper bound), so 4/20 (20%) for a paid token is a deliberately lower bar.
- Read-out: fewer than 2 tokens = go back to `/founder-offer` and `/founder-pricing` (probably the trust wall, not price); 2 to 3 = extend to 20 more owners; 4+ = proceed to build the backend and schedule setups for March.
- Money at risk: demo cost only (estimate Rs 6,000/month travel). Do not spend the Rs 60,000 backend budget until the test passes.

## 2. Countdown (Dec 14, 2026 to Mar 15, 2027)
| Week of | Task | Owner | Critical path |
|---|---|---|---|
| Dec 14 | Replace estimates in `numbers.json` with real quotes (hosting, legal, tablet) | F | |
| Dec 14 | List 40 Kanpur halls; plan 20 visits | F | |
| Dec 21 | Fix top demo gaps: offline view plan, backup/export screen, owner alerts screen; record 30-sec demo video | F | |
| Dec 28 | Competitor research by hand (none done): 2 hours, fill `competitors.csv` | F | |
| Jan 4 to Feb 12 | **Run the paid-token test**: 20 visits, log objections | F | **yes** (gates everything) |
| Jan 11 | Check names: trademark and domain for "Pakki Tarikh" and HallDiary | F | |
| Jan 18 | Find a lawyer, quote for terms and data policy | F | |
| Feb 1 | Business registration decision with an accountant; bank account; GST question | F + accountant | |
| Feb 8 | Read-out of test; go/no-go | F | **yes** |
| Feb 15 | Backend: login, multi-user sync, daily backup, export (the board's and every buyer's condition) | F (+ contractor, est Rs 60,000) | **yes: longest task** |
| Feb 22 | Security review, terms and privacy signed off | F + lawyer | yes |
| Mar 1 | Marketing calendar starts (launch minus 14, `marketing.md`) | F | |
| Mar 6 | **Soft open:** one friendly hall, full setup, register in parallel, 1 week | F | yes |
| Mar 15 | **Public launch (founding-5 begin)** | F | |
If the backend slips, move the launch; do not launch on the demo (no sync = false clash safety).

## 3. Launch day run sheet (Mar 15)
| Time | What |
|---|---|
| 7:30 | Check backups and error log; fix anything red |
| 9:00 | Send WhatsApp broadcast (founding-5, closes Mar 31) |
| 10:00 | Setup visit 1: scan register, enter rates and bookings, read dates back |
| 13:00 | Call 3 token-holders to book setup dates |
| 15:00 | Setup visit 2 or demo |
| 18:00 | Reconcile entries again; send owner a plain summary by WhatsApp |
| 20:00 | Log numbers and objections |
If something breaks (app down, wrong date shown): call the owner first, switch them to the register, restore from backup, write it down (risks 2 and 3 in `ops.md`).

## 4. First 30 days: numbers and reviews
| Metric (weekly) | Source | Change something if |
|---|---|---|
| Demos done | `marketing.md` | under 3 a week |
| Demo to token or pilot | `marketing.md` | under 20% |
| Pilots using the app on day 14 | ops | under 60% |
| Paying venues vs break-even | CFO: break-even is 36 paying venues (Rs 1,499); plan 40 | on track only if month-12 ramp reaches about 32; behind if fewer than 2 live in month 2 |
| Mismatches found in weekly reconcile | ops | any date mismatch is a stop-and-fix |
**Day 7:** are the first pilots entering bookings by themselves? Which screens do staff skip?
**Day 14:** did the app catch one real clash or discount? Is the register still the main record? Is the owner still checking alerts?
**Day 30:** will the first pilots pay Rs 1,499 after the free month? Which objection from the panel (trust, habit, timing) did real owners confirm or contradict? Revise the offer and price from real answers.
