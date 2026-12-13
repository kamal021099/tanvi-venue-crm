# Offer: Venue Bookings

Built from the panel's passes (trust 5, habit 5, timing 3, price 2) and the board's conditions. Costs are **not yet checked by the CFO** (`numbers.json` missing); every promise below must be costed before it is used.

## Problem list (buyer's words, from panel results)
Before: "my register works" · "what if the app loses my bookings / phone is lost" · "unknown company with my customers' details" · "my CA or nephew must approve" · "who enters my old bookings" · "it's wedding season, not now" · "price per hall adds up" · "will it work with poor internet".
During: "my staff are not good with apps" · "two diaries that disagree" · "cash taken at the counter never gets entered" · "slower than my register in the middle of a call".
After: "can I get my data out if you shut down" · "will staff still use it after the free month".

## Stack (value 1-5 / cost to deliver 1-5; kept = high value, low-to-medium cost)
| Problem | Solution | Value | Cost | Keep |
|---|---|---|---|---|
| Data loss, shutdown | Automatic cloud backup + one-tap export to PDF/Excel + written "your data is yours" | 5 | 2 | yes (core) |
| Who enters my bookings | Done-for-you setup, checked line by line against your register | 5 | 4 (founder time) | yes, capped at first 5-10 venues |
| Staff not good with apps | One staff WhatsApp-style screen + in-person first-week training | 4 | 4 | yes in Plus tier |
| Two diaries disagree | Run the register alongside for 30 days, we reconcile weekly | 4 | 3 | yes |
| Unknown company | Reference list of named pilot venues (only once real), plain-language data promise | 4 | 1 | yes, only when true |
| Cash never entered | Receipts only from the app; every advance/discount alerts the owner's phone | 4 | 2 | yes |
| Wedding season | Start in the off-season; no charge until you have run one full month live | 3 | 1 | yes |
| Per-hall price | One flat price for all halls | 4 | 1 | yes |
| Poor internet | Offline viewing of the calendar, sync later | 4 | 5 | later (build cost) |

## The offer
**Name: "Clash-Free Calendar"** (working name; brand skill may change it).
- **Core:** every date and slot on one phone calendar, so two families are never promised the same date; holds release by themselves; advances and dues tracked with WhatsApp receipts.
- **Bonus 1: We load it for you.** Rates and current bookings entered and checked against your register.
- **Bonus 2: Your data is yours.** Daily backup; download everything any time; written promise.
- **Bonus 3: Owner alerts.** Every advance and discount sends you a message; staff cannot discount past your cap without your approval.
- **Guarantee (to be costed by CFO):** if the app lets a confirmed date be double-booked through its own fault, that month and the next are free and we help calm the family. Only promise it once the clash logic runs on a real backend.
- **Urgency (true only):** first 5 founding venues in Kanpur get setup and training free; the number is real because the founder does the setup by hand.
- **Price:** Rs 1,499 per venue per month, all halls (see `pricing.md`).

## Value equation (1-10)
| | before | after | what moves it |
|---|---:|---:|---|
| Dream outcome (no double bookings, dues collected) | 6 | 7 | outcome-named offer, owner alerts |
| Likelihood it works | 3 | 6 | backup/export, reconcile alongside register, founding-venue references (once real) |
| Time to result | 4 | 6 | done-for-you setup |
| Effort and sacrifice | 3 | 6 | setup done, staff training, register kept running |
These scores are judgment, not measurement.

## Re-test
Same 20 buyers (seed 76017), v1 pitch vs v2 pitch (`pitch-v1.md`, `pitch.md`). Old results kept in `founder/panel-v1/`.
- **Buy rate: 5/20 (25%) -> 9/20 (45%).** Single-hall owners 30% -> 60%.
- Passes by reason: trust 5 -> 3, habit 5 -> 4, timing 3 -> 3, price 2 -> 1.
- Caveats: the v2 pitch also changed the price (Rs 1,999 per hall -> Rs 1,499 per venue) and makes the first month risk-free, so "buy" mostly means "start the free pilot", not "pay". Simulated buyers lean agreeable; read 45% as an upper bound.
- Still unanswered by the offer: timing (wedding season) and habit (register loyalists). New objections that appeared: cash taken at the counter and never entered; offline use; staff slipping back to paper. These are product and operations problems, not copy problems.
