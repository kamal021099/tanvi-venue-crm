# Venue Bookings (working name; repo: tanvi-venue-crm) · Business plan

**Verdict: Not yet**

- ✓ Each venue-month earns Rs 1099.00 before fixed costs (73% contribution).
- ✗ Year 1 operating LOSS: Rs 285,566.
- ✓ Break-even is 36 venue-months a day against a capacity of 60.
- ✓ 9 of 20 simulated buyers buy (45%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | Rs 1499.00 a venue-month |
| Profit margin at plan | 8% per venue-month |
| Break-even | 36 venue-months a day |
| Year 1 operating profit | -Rs 285,566 |
| Startup spend | Rs 115,000 |
| Cash needed before it pays for itself | Rs 400,566 |
| Startup money earned back | not in year 1 |
| Buyer panel | 9 buy · 11 pass |

## The idea

- What it is: A phone-first booking CRM for banquet halls and wedding lawns: pencil holds that auto-expire, clash warnings, quotes sent on WhatsApp, advance/dues tracking with receipts, and a "Show client" tablet showcase of halls, decor and menus. Today it is a demo with mock data in the browser (no backend, no login).
- Who it is for: Owner-managed banquet halls / wedding lawns in Indian tier-2 and tier-3 cities (demo venue is in Kanpur, UP), with 1-3 halls, a small staff, and bookings run on paper registers, calls and WhatsApp. (ASSUMPTION: the user has not stated the target customer; this is inferred from the demo.)
- What it sells, at what price: Software subscription per venue. (ASSUMPTION, not decided by the user: roughly Rs 1,500-2,500 per month per venue, or a one-time setup fee plus a yearly plan. To be tested by /founder-pricing.)
- Where and how: Sold by in-person demos to venue owners using the app on a phone/tablet, with WhatsApp follow-up; delivered as a web app. Needs a real backend, login and multi-user sync before it can be sold. (ASSUMPTION: channel inferred from README, "UI demo for venue conversations".)
- Budget and constraints: Unknown. Solo founder building with Next.js; no stated budget or timeline. Currently a front-end-only demo.

## Summary

**Venue Bookings (Clash-Free Calendar)** is a phone booking app for owner-run banquet halls and lawns in tier-2 and tier-3 Indian cities (starting with Kanpur): one calendar with clash warnings, expiring pencil holds, WhatsApp quotes and receipts, and owner alerts on advances and discounts. Target customer, price and channel are the assistant's assumptions, not decisions by the founder.

**Verdict: Not yet.** The failing check is Year 1: operating loss of Rs 285,566 (about Rs 400,566 of cash needed including Rs 115,000 startup, not earned back in year 1). Behind it: Rs 1,099 earned per venue-month (73%) before fixed costs; break-even 36 paying venues at Rs 1,499; plan margin 8% at 40 venues. All costs are estimates. Per the plan's rules, this is not softened: what must change is volume or price. Test Rs 1,999 flat (`/founder-pricing`: break-even 25, year-1 loss Rs 202,566) and the 12-month ramp (`/founder-launch` test), and replace estimates with real quotes (`/founder-cfo`).

**Board and panel.** Board: 3 "fund if", average 4.7/10; disagreement: the product lens (6) likes the product, offers and monopoly lenses (4 each) doubt demand and defensibility. Panel: 5 of 20 simulated buyers (25%) on the first pitch, 9 of 20 (45%) after the offer was rebuilt (flat Rs 1,499, we load your data, risk-free first month); mostly free-pilot signups, so an upper bound. Competitors: not researched (search was blocked), so the gap is unproven.

**Biggest risk:** trust. Owners will not put their calendar on an unknown company's app with no backend; the demo has no sync, no login. A double booking caused by the app would end the business. Plan: build the real backend before any paid sale and run 3 to 5 founding pilots with the register running alongside.

**To start:** about Rs 400,566 of cash cover for year 1 (CFO), and a passing first test: 4 of 20 owners pay a Rs 500 token (`launch.md`), Jan 4 to Feb 12 2027.

**This week:** do two hours of manual competitor research and replace the estimated costs with three real quotes; then list 20 Kanpur halls for the token test.

The panel is simulated buyers and the numbers are projections; real owners and real quotes confirm or change them. Not financial, legal or tax advice.

## What the board said

**Vote: 3 FUND IF, 0 fund, 0 pass. Average score 4.7/10** (Offers 4, Monopoly 4, Product 6).
Note: target customer, price and channel in `idea.md` are assumptions, not founder decisions.

### Risks more than one member raised (go first)
1. **No proof and no real backend.** Offers and Product both say owners cannot trust their calendar to a single-device demo with no login or sync; a double booking would destroy the one promise the product makes. Monopoly lists a real backend as a condition too. (All three.)
2. **No competitor research and no evidence anyone will pay.** Offers and Monopoly: price is an assumption, rivals are unknown, and the offer may collapse into a price fight or be copied. (Answered by /founder-competitors, /founder-consumer, /founder-pricing.)
3. **No sales path beyond founder demos.** Offers and Monopoly: cost to win one venue is unknown.
4. **Unclear single job.** Product: eight screens with no one thing an owner pays for.

### Conditions (checklist for the rest of the pack)
- [ ] Competitor map naming one city/segment with no strong rival (/founder-competitors)
- [ ] Simulated buyer demand by segment, then a real test (/founder-consumer, /founder-launch)
- [ ] Price from buyer answers plus at least one paid commitment (/founder-pricing)
- [ ] Offer named for the outcome, with an affordable guarantee and done-for-you setup (/founder-offer, /founder-cfo)
- [ ] Pilot with 3+ real venues on a backend with login and backup; record before/after (/founder-launch, /founder-ops)
- [ ] One-sentence core job; cut v1 to the screens that serve it (product decision)
- [ ] Written answer to "what stops a copycat in month six" (/founder-brand, /founder-marketing)
- [ ] Cost to win a venue known (/founder-cfo, /founder-marketing)
- [ ] Design the WhatsApp quote and receipt the family sees as carefully as the showcase (product decision)

### Where the members disagree
Product (6) likes the product and sees the problem as scope and sync; Offers and Monopoly (4 each) see the problem as the business: unproven demand and no defensibility. Offers frames the win as "stop losing bookings and money"; Monopoly says the only durable edge is switching cost once a venue's calendar and payments live in the app.

### Strongest version of this business
Not a feature-rich CRM, but a **double-booking and dues-collection guarantee for owner-run halls in one city (Kanpur)**: founder sets up each venue, runs 3 to 5 pilot venues on a real backend, and charges for the outcome (clash-free calendar, advances collected), with the Show-client tablet as the sales hook. This is narrower than the demo's eight-screen pitch.

Open questions no memo could answer: number of venues reachable, cost of a lost booking, what owners use today, willingness to pay.

## The competition

**Status: NOT RESEARCHED. No verified competitor data.** On 2026-12-14 the search tool failed (model error) and the fallback fetch was blocked by a bot-check, so no public source could be read. Under this skill's rules nothing was filled in from memory: `competitors.csv` has headers only. Treat every downstream "gap" claim as unproven.

### What we can say without sources
Substitutes taken from the project's own brief (not external research):
| Substitute | Note |
|---|---|
| Paper register / diary | the current tool the demo targets; free; no clash or expiry warnings |
| WhatsApp threads and phone calls | where quotes and holds live today |
| Spreadsheet (Excel/Sheets) | likely, unverified |

### Not yet known (must be checked by hand)
- Direct: banquet/venue management software sold in India; any with Hindi UI, WhatsApp quotes and pencil holds.
- Indirect: generic CRMs; wedding-marketplace lead tools sold to venues.
- Their prices, ratings, and review complaints. Search how an owner would: "banquet booking software India", "marriage hall software", "banquet management app".

### Gap and threat
- **Gap: cannot be stated.** The product's rules (pencil expiry, discount approval, price-locked quotes, showcase) are the hypothesis, not evidence.
- **Threat (reasoning only):** the board's Monopoly lens judged copying easy for a generic CRM or local agency; unverified.

### To close this
Re-run `/founder-competitors` when web search works, or do 2 hours of manual search and fill the CSV. Blocks: pricing, offer, CFO market benchmarks.

## The buyer panel

**9 buy · 11 pass** (45% buy) out of 20 simulated buyers. Seed 76017, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Single-hall owner-operator | 10 | 60% |
| Two-to-three hall owner with a manager | 7 | 43%  (thin) |
| Manager or family member who runs the desk | 3 | 0%  (thin) |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Early adopter | 2 | 100%  (thin) |
| Owner who fears staff leakage | 3 | 100%  (thin) |
| WhatsApp-native | 4 | 50%  (thin) |
| Busy-season skeptic | 2 | 50%  (thin) |
| Price-sensitive | 3 | 33%  (thin) |
| Register loyalist | 4 | 0%  (thin) |
| Relies on a nephew or accountant | 2 | 0%  (thin) |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| Rs 1,014,000 to Rs 1,835,000 | 7 | 57%  (thin) |
| Rs 1,835,000 and up | 7 | 43%  (thin) |
| under Rs 1,014,000 | 6 | 33%  (thin) |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| habit | 4 | "My register has run three halls for years and my manager and staff know it by heart. I don't have a clash problem big enough to make everyone learn a phone app, even if the first month is free." (P001) · "I have run this hall from one register for years and we have not double-booked a family yet. The price is nothing to me, but I am not putting my desk on a phone app that my staff will fumble while a family is sitting there haggling." (P014) |
| timing | 3 | "It's the middle of wedding season and I'm not touching how my bookings run right now, even if it's free. It's not a bad idea, especially the advance alerts and the discount limit for staff, but call me after February." (P004) · "We are in the middle of the wedding season and my desk cannot take a new system right now, even a free one. The price is nothing for us; the problem is my staff's attention and the risk of a mistake on a booked date." (P008) |
| trust | 3 | "I don't know this company, and you want all my bookings, my rates and my families' phone numbers on your app. Free month or not, I won't sign anything until my CA or my nephew has checked who you are, and that won't happen this week." (P005) · "I am not handing my families' names, numbers and payment details to a company I have never heard of, and right now in the middle of the season I am not touching how the desk runs. My nephew or our CA would have to look at it first, and that will not happen before the season ends." (P006) |
| price | 1 | "I have one hall, my diary and phone cost me nothing, and I have not double-booked anyone in years. Rs 1,499 every month is about Rs 18,000 a year for something my diary already does. I might let you set it up free, but I would not keep paying once the free month ends." (P003) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| convenience | 4 | "My big worry was who will type in all my bookings and rates, and they say they will do it and check it against my register, and I pay nothing until a full month is running. At Rs 1,499 for all my halls, I lose nothing by letting them try in the off-season, and the discount alerts on my phone are something I would actually use." (P002) · "I like trying new apps, and with free setup, the register running alongside and nothing to pay until a full month live, I risk very little. If it really stops me forgetting a pencil hold or chasing an advance I already got, Rs 1,499 is nothing for my hall." (P009) |
| need | 3 | "I take booking calls on my own mobile across two-three halls and a double-booked date is the one mistake that really costs me, so a clash warning plus discount alerts is worth trying. The first month free with the register running alongside means I risk nothing, and I like showing new apps to other owners." (P012) · "My register works, but it doesn't tell me when a manager gives Rs 20,000 off or pockets an advance. An alert on my phone for every advance and discount, plus a cap they can't cross, is the part I'd actually pay for. And since the first month is free with the register still running, I lose nothing by trying it." (P013) |
| trust | 1 | "Every discount and advance pinging my phone, and staff not being able to cut the rate without my say, is the thing I actually lose sleep over. You enter my bookings yourselves, I pay nothing until a full month runs live, and Rs 1,499 is nothing next to one wrong discount, so I will try it while keeping my diary going." (P018) |
| timing | 1 | "I'll sign up only because it starts in my off-season, my register keeps running alongside and I pay nothing until a full month live. For Rs 1,499 a month, an advance alert on my phone and staff unable to discount without me is worth trying, but if anyone tries to set it up during wedding season, I'm out." (P019) |

### What would flip a no

- If another hall owner I know in Kanpur showed me it had stopped a real double booking or caught advance money going missing, and my manager said he could run it himself.
- A one-hall price of around Rs 499 a month, or a one-time fee, and a printed copy of my bookings every week so I am never stuck without the app.
- If someone came back in the off-season and showed me it working inside WhatsApp, with my bookings still there after switching phones, I would put it alongside the register for a month.
- If my CA looks at it and says it's fine, and I can talk to another hall owner in Kanpur I know who has used it for a full season without trouble.
- If our CA or my nephew checks it and says it is safe, and I can see another hall in Kanpur that I know actually using it for a season without trouble.
- Seeing it running for a full season at a hall owner I personally know in Kanpur, with that owner telling me face to face that nothing went wrong, plus a written agreement on who owns and can see my data.
- Come back in the off months (March or July) with someone who sits at my desk, loads my register themselves and shows me every date matches before I stop trusting the paper.
- If your person comes back in March when the season slows, and my staff can block and check dates by sending a WhatsApp message instead of learning a new app, I would try the free month.
- Seeing another hall owner in Kanpur I know run it through a full wedding season with no mix-ups, and my own desk staff telling me it is easier than the register.
- If after the free month my manager is actually using it every day without calling me, and it has caught at least one real clash or stopped a discount I did not approve, and the price comes down to around Rs 799.
- See it running in another Kanpur hall owner's venue through a full season without a clash, and have your person set it up in my off-season so my manager only has to use it and I can watch the advance alerts myself.

Buyers say they would buy **1.0 times** in the first month on average.

20 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## Pricing

Basis: 20 simulated buyers (`founder/panel/`), no verified competitor prices (research was blocked, see `competitors.md`), no CFO numbers yet. All amounts are Rs per month. **Simulated answers pick what to test; they are not proof.**

### Panel price range (see `pricing-curve.md`; the tool prints "$" but the answers are Rs)
Acceptable range Rs 315 to Rs 2,994. Least resistance about Rs 316, indifference point about Rs 1,004. Median answers: too cheap 299, a bargain 800, getting expensive 2,499, too expensive 4,999. The assumed Rs 1,999 sits inside the range but near the "getting expensive" point of several buyers (P001, P007, P014, P017).

### 1. The price
**Rs 1,499 per venue per month, flat for all halls in the venue** (annual option Rs 14,999). Reasons:
- Inside the range and under the median "getting expensive" point (Rs 2,499).
- Fixes the clearest price complaint: per-hall pricing made a 3-hall owner see about Rs 6,000/month (P011, P015, P016). Two buyers asked for one flat price.
- Margin and break-even: **not computed.** `founder/numbers.json` does not exist yet; `/founder-cfo` must test Rs 1,499 against hosting, support and onboarding cost. Do not treat this price as final until it does.

### 2. Ladder (hypothesis)
| Rung | Price | Includes | Reason to step up |
|---|---|---|---|
| Starter | Rs 799 | calendar, holds, clash warnings, 1 user | the cheap entry for the "bargain" buyers |
| Standard | Rs 1,499 | + quotes/receipts on WhatsApp, dues, owner approval, all halls, 3 users | the core promise |
| Plus | Rs 2,999 | + Show-client showcase, backup export, daily WhatsApp summary, in-person staff training | the "trust and handholding" buyers asked for this |

### 3. Opening offer
"Founding venue" pilot: first 30 days free **with setup done for you** (rates and current bookings loaded, checked against the paper register), limited to the first 5 venues in Kanpur, closing on a date the founder sets. Then Rs 1,499. No fake "was" prices. Start it in the off-season: 3 of 20 buyers said wedding season is the wrong time.

### 4. What to test with real buyers
Two prices: Rs 999 vs Rs 1,999, flat per venue, shown to 10 owners each in person, with a paid commitment (token of Rs 500 to hold a founding spot) rather than a "would you". Compare token take-up, not opinions.

### 5. Top price/value objections, verbatim (simulated buyers)
- "Rs 1,999 every month for one hall is Rs 24,000 a year for something my diary and WhatsApp do for free." (P003)
- "Two thousand a month per hall means six thousand a month for my three halls, seventy thousand a year, for something my diary and WhatsApp already do for free." (P015)
- Price was not the main blocker for most: trust (5), habit (5) and timing (3) outnumbered price (2). Fix backup/data-ownership and handholding before discounting.

## The offer

Built from the panel's passes (trust 5, habit 5, timing 3, price 2) and the board's conditions. Costs are **not yet checked by the CFO** (`numbers.json` missing); every promise below must be costed before it is used.

### Problem list (buyer's words, from panel results)
Before: "my register works" · "what if the app loses my bookings / phone is lost" · "unknown company with my customers' details" · "my CA or nephew must approve" · "who enters my old bookings" · "it's wedding season, not now" · "price per hall adds up" · "will it work with poor internet".
During: "my staff are not good with apps" · "two diaries that disagree" · "cash taken at the counter never gets entered" · "slower than my register in the middle of a call".
After: "can I get my data out if you shut down" · "will staff still use it after the free month".

### Stack (value 1-5 / cost to deliver 1-5; kept = high value, low-to-medium cost)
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

### The offer
**Name: "Clash-Free Calendar"** (working name; brand skill may change it).
- **Core:** every date and slot on one phone calendar, so two families are never promised the same date; holds release by themselves; advances and dues tracked with WhatsApp receipts.
- **Bonus 1: We load it for you.** Rates and current bookings entered and checked against your register.
- **Bonus 2: Your data is yours.** Daily backup; download everything any time; written promise.
- **Bonus 3: Owner alerts.** Every advance and discount sends you a message; staff cannot discount past your cap without your approval.
- **Guarantee (to be costed by CFO):** if the app lets a confirmed date be double-booked through its own fault, that month and the next are free and we help calm the family. Only promise it once the clash logic runs on a real backend.
- **Urgency (true only):** first 5 founding venues in Kanpur get setup and training free; the number is real because the founder does the setup by hand.
- **Price:** Rs 1,499 per venue per month, all halls (see `pricing.md`).

### Value equation (1-10)
| | before | after | what moves it |
|---|---:|---:|---|
| Dream outcome (no double bookings, dues collected) | 6 | 7 | outcome-named offer, owner alerts |
| Likelihood it works | 3 | 6 | backup/export, reconcile alongside register, founding-venue references (once real) |
| Time to result | 4 | 6 | done-for-you setup |
| Effort and sacrifice | 3 | 6 | setup done, staff training, register kept running |
These scores are judgment, not measurement.

### Re-test
Same 20 buyers (seed 76017), v1 pitch vs v2 pitch (`pitch-v1.md`, `pitch.md`). Old results kept in `founder/panel-v1/`.
- **Buy rate: 5/20 (25%) -> 9/20 (45%).** Single-hall owners 30% -> 60%.
- Passes by reason: trust 5 -> 3, habit 5 -> 4, timing 3 -> 3, price 2 -> 1.
- Caveats: the v2 pitch also changed the price (Rs 1,999 per hall -> Rs 1,499 per venue) and makes the first month risk-free, so "buy" mostly means "start the free pilot", not "pay". Simulated buyers lean agreeable; read 45% as an upper bound.
- Still unanswered by the offer: timing (wedding season) and habit (register loyalists). New objections that appeared: cash taken at the counter and never entered; offline use; staff slipping back to paper. These are product and operations problems, not copy problems.

## The numbers

**All costs are the assistant's estimates; no quotes exist (see `cfo-sources.md`). Replace them before relying on any of this.** Unit = one paying venue-month, so "a day" columns mean paying venues.

- **The margin:** each venue-month at Rs 1,499 leaves Rs 1,099 (73%) after its own costs. At the 40-venue plan the business earns an 8% margin after Rs 39,000 of monthly fixed costs. Break-even is 36 paying venues.
- **The line to watch: how many venues pay, and how fast.** Volume -20% turns the plan margin to -8%. Year 1 uses a guessed ramp (0 to 32 venues), so month 12 is still below break-even.
- **Cash:** Year 1 operating profit is -Rs 285,566; with Rs 115,000 startup spend the founder needs about **Rs 400,566** before it pays for itself, and it is not earned back in year 1. Most of the fixed cost (Rs 30,000) is the founder's own living draw; set it to what you can truly afford.
- **Three ways to improve (what-if runs):**
  1. Price Rs 1,999 flat per venue: break-even 25 venues, margin 31%, year-1 loss Rs 202,566 (but the panel's price answers put Rs 1,999 near "getting expensive").
  2. Price Rs 2,499 (e.g. the Plus tier): break-even 19, margin 45%, year-1 loss Rs 119,566. Only works if Plus buyers exist; untested.
  3. 25% more venues than the ramp (50 at plan): margin 21%, year-1 loss Rs 239,958. Sales effort and trust-building decide this, not cost cutting.
- **Board's money conditions:** "cost to win a venue known" not met (no marketing numbers); "tested price" not met; "affordable guarantee" not costed: the double-booking guarantee costs up to 2 free months (Rs 2,998) per claim, affordable only at very low claim rates, unmodelled.
- Prices here are before GST. An accountant should check structure, GST on software and tax before money moves. Not financial advice.

### Unit economics: Venue Bookings (Clash-Free Calendar). ALL COSTS ARE ESTIMATES, not quotes. Unit = one paying venue for one month; days_per_month=1 so 'per day' columns read as paying venues.

Every number below comes from the input file. Nothing is looked up or guessed.

### One venue-month

| line | per venue-month |
| --- | ---: |
| Price | Rs 1,499.00 |
| Cloud hosting, database, backup per venue (estimate) | -Rs 120.00 |
| WhatsApp/SMS messaging per venue (estimate) | -Rs 150.00 |
| Payment/collection fee ~2% (estimate) | -Rs 30.00 |
| Support time per venue (estimate) | -Rs 100.00 |
| **Contribution** (what each venue-month leaves to pay the fixed costs) | **Rs 1,099.00** (73%) |

### The margin that matters

Fixed costs: Rs 39,000 a month (Founder living draw (estimate, founder to set) Rs 30,000, Software, domain, monitoring, tools (estimate) Rs 3,000, Travel and printing for demos and setup visits (estimate) Rs 6,000).

- **Break-even: 36 venue-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (40 a day): **8%** of every sale, after every cost.
- Capacity: 60 a day.

### Year 1, month by month

| month | venue-months a day | revenue | profit | cumulative (after Rs 115,000 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | Rs 0 | -Rs 39,000 | -Rs 154,000 |
| 2 | 2 | Rs 2,998 | -Rs 36,802 | -Rs 190,802 |
| 3 | 4 | Rs 5,996 | -Rs 34,604 | -Rs 225,406 |
| 4 | 6 | Rs 8,994 | -Rs 32,406 | -Rs 257,812 |
| 5 | 8 | Rs 11,992 | -Rs 30,208 | -Rs 288,020 |
| 6 | 11 | Rs 16,489 | -Rs 26,911 | -Rs 314,931 |
| 7 | 14 | Rs 20,986 | -Rs 23,614 | -Rs 338,545 |
| 8 | 17 | Rs 25,483 | -Rs 20,317 | -Rs 358,862 |
| 9 | 20 | Rs 29,980 | -Rs 17,020 | -Rs 375,882 |
| 10 | 24 | Rs 35,976 | -Rs 12,624 | -Rs 388,506 |
| 11 | 28 | Rs 41,972 | -Rs 8,228 | -Rs 396,734 |
| 12 | 32 | Rs 47,968 | -Rs 3,832 | -Rs 400,566 |

- **Year 1 operating profit: -Rs 285,566** on Rs 248,834 of revenue.
- After the Rs 115,000 startup spend: -Rs 400,566.
- Startup money earned back: not within year 1.
- Cash you need before it pays for itself: **Rs 400,566**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 8% | 36 | -Rs 285,566 |
| Price -10% | -2% | 42 | -Rs 310,449 |
| Volume -20% | -8% | 36 | -Rs 322,053 |
| Unit costs +15% | 4% | 38 | -Rs 295,526 |

### Red flags

- Year 1 loses money on operations (-Rs 285,566).
- The startup spend is not earned back within year 1.

## Marketing

Evidence: buyer panel v2 (9 of 20 "buy", mostly free-pilot signups; upper bound), `offer.md`, `pricing.md`, `cfo.md`. Competitor evidence is missing (not researched). Launch date is an assumption: **Mon 2027-03-15**, in the off-season the panel asked for. Founder should move it.

### Who first
Panel v2 buy rate: single-hall owner-operators 60% (10 buyers), two-to-three-hall owners 43% (7, thin), managers 0% (3, thin). Strongest behaviours: owner who fears staff leakage, early adopter, WhatsApp-native. Weakest: register loyalists, relies-on-nephew/CA, busy-season skeptics. **Start with owner-operators of one hall in Kanpur who say they worry about staff discounts and cash.**

### Positioning (three versions)
1. For single-hall owners in Kanpur who worry staff give discounts or keep advances, Clash-Free Calendar is the booking app that alerts your phone on every advance and discount, unlike the paper register that only you can read.
2. For hall owners who take booking calls on their own mobile, Clash-Free Calendar is the calendar that stops two families getting the same date, unlike a diary and WhatsApp.
3. For hall owners afraid of changing systems, Clash-Free Calendar is the booking app we set up for you and run beside your register for a month, unlike software you must learn alone.

**Recommend #1 with #3 as the proof line.** Evidence: the leakage-fear buyers converted (P013, P017, P018) and "who enters my data" was the first doubt the setup bonus removed (P002, P010, P015). Version 3 answers trust and timing, the biggest passes.

### Channels (start with three)
| Channel | Why it fits | Cost (estimate) | Works if |
|---|---|---|---|
| In-person demo at the hall with the tablet and "Show client" | Panel: trust needs a face; owners are on site | founder time, travel Rs 6,000/mo in CFO | 3 demos a week, 1 in 4 starts a pilot |
| Referral from pilot owners and their CA/nephew | 5 of 20 passed on trust, asking for a known local owner or CA to vouch | free; offer a free month for each referral that goes live | each pilot gives 1 intro |
| WhatsApp (broadcast list, voice note, 30-second demo video) | WhatsApp-native owners buy most | free | replies to the first message |
Not doing: paid Google/Instagram ads (no cost-to-win data, tiny local audience, trust is the blocker), marketplaces (unresearched, owners already pay them for leads), cold email.

### 30-day calendar (launch Mon 2027-03-15)
| Date | Action | Channel |
|---|---|---|
| Mar 1-2 | List 40 Kanpur halls (Maps, road signs); mark owner name and phone | desk |
| Mar 3-5 | Record 30-sec demo video: clash warning, alert on phone | WhatsApp |
| Mar 6-8 | Visit 3 halls with the tablet; ask to see their register | in person |
| Mar 9 | Ask each visited owner for one other owner's name | referral |
| Mar 10-12 | Set up demo data matching the real hall's rates | desk |
| Mar 13 | Send WhatsApp broadcast: founding-5 offer, closes Mar 31 | WhatsApp |
| **Mar 15** | **Launch: first founding-venue setup visit** | in person |
| Mar 16-20 | 5 demos, 2 setups; the first pilot owner asks their CA to review | in person |
| Mar 21 | Post nothing new? Share how a setup works: register vs app side by side (own data, owner's permission) | WhatsApp |
| Mar 22-26 | 5 more demos; week-1 check-in on live pilots; fix what staff hate | in person |
| Mar 27 | Referral message to pilot owners' contacts | WhatsApp |
| Mar 28-30 | Review: pilots live, clashes caught, time per setup | desk |
| **Mar 31** | **Founding-5 offer ends** | WhatsApp |
Quiet days: share one thing learned at a setup (no names without permission), or a behind-the-scenes of building a feature requested by an owner.

### Ten hooks (each answers one panel objection or reason)
1. "Kya aapke staff ne aaj discount diya? Ab aapke phone par alert aayega." (leakage fear)
2. "Do parivaron ko ek hi date? Ab nahi." (clash)
3. "Register wahi rakhiye. Pehle mahine saath chalaate hain." (habit)
4. "Aapki booking hum bharenge, register se milaake." (who enters my data)
5. "Aapka data aapka. Roz backup, ek tap me download." (trust/data loss)
6. "Season mein nahi, off-season mein shuru karein." (timing)
7. "Ek venue, saari halls, ek price: Rs 1,499." (per-hall price)
8. "Pehla mahina live hone tak koi charge nahi." (risk)
9. "Rasid sirf app se: family ko WhatsApp par, aapko copy." (cash leak)
10. "Kanpur ke pehle 5 venues ke liye free setup." (true scarcity: founder does each by hand)
Headlines in Hindi are drafts; have a Kanpur Hindi speaker check them.

### Budget and customer value
Spend is mostly founder time. Cash budget (assumption): Rs 15,000 for the first 30 days (printing, tablet stand, mobile data, ride costs), within the CFO's Rs 6,000/month travel plus Rs 10,000 launch collateral.
Maximum to win one venue: CFO contribution Rs 1,099 per venue-month. A 6-month payback rule (assumption; churn unknown) gives **at most Rs 6,594** per paying venue, including founder setup time valued at a rate the founder sets. The panel's "buys 1.0 times first month" is a free-pilot signup, not revenue, so expect lower conversion to paid.
Watch weekly: (1) demos done (<3 a week: change the list or the pitch), (2) demo to pilot-start rate (<20%: change the offer), (3) pilots still using the app on day 14 (<60%: fix staff training before selling more).

### Rules followed
No fake testimonials; panel quotes are research only; no performance claims about clashes prevented until real pilot data exists.

## Brand

Positioning from `marketing.md` (version 1 + 3): for owner-operators who fear staff leakage and double bookings, the booking app that alerts your phone on every advance and discount, set up for you, running beside your register.

### Name candidates (10)
| # | Name | Style | Says / sounds | Risk |
|---|---|---|---|---|
| 1 | Clash-Free Calendar | descriptive | the outcome, clear in English | generic; hard to trademark |
| 2 | Tarikh | evocative (Hindi/Urdu "date") | short, easy to say | common word, likely taken |
| 3 | Pakki Tarikh | evocative ("confirmed date") | the promise of a firm booking | non-English, harder in other regions |
| 4 | Shubh Tarikh | evocative ("auspicious date") | matches wedding culture | many wedding businesses use "Shubh" |
| 5 | HallDiary | descriptive | "diary" echoes the register they trust | plain |
| 6 | Bookhall | descriptive | easy | generic, probably used |
| 7 | Mahurat | evocative | wedding-date feel | common |
| 8 | Dateguard | invented | guards dates and money | English-only, "guard" may sound policing |
| 9 | Registerr | invented | the register, upgraded | looks like a typo |
| 10 | Banquet Book (Kanpur) | place | local, humble | caps growth |
**Shortlist: Pakki Tarikh, HallDiary, Clash-Free Calendar (as the offer name, not the company).** "Pakki Tarikh" is recommended: it says "firm date" in the owners' own language.

### Checks the founder must finish (not done; no web access here)
- **Trademark (India):** IP India public search, https://tmrsearch.ipindia.gov.in/ ; class 9 (software) and class 42 (SaaS) at minimum. Check phonetic variants (Pakki/Pakkee/Pucca). A trademark attorney confirms; nothing is registered until the founder files.
- **Domain:** check .in and .com for each shortlist name (not checked). Alternatives: pakkitarikh.in, usepakkitarikh.com.
- **Handles:** Instagram, YouTube, X, WhatsApp Business name (not checked).
- **Confusion:** no competitor list exists (`competitors.md` unresearched), so this check cannot be done yet.

### Voice and promise
- **Promise:** "Your dates stay yours, and you see every rupee that moves."
- **Tagline options:** (1) "Pakki date. Pakka hisaab." (firm date, firm accounts) (2) "Ek date, ek hi parivaar." (3) "Register wahi, bharosa naya."
- **Voice (three adjectives):**
  - Plain: do speak like the owner talks; don't use "solutions", "synergy", software words.
  - Respectful: do address them as owner of a respected house; don't imply their register or staff are backward.
  - Steady: do state what is and isn't guaranteed; don't promise "never any mistake".
- **Before/after** (from pitch): "It puts every date and slot on one calendar, warns you before a clash." -> "Dono parivaron ko ek hi date nahi milegi. Clash se pehle aapke phone par warning aayegi."

### The look
Reuse what the app already ships (`src/app/globals.css`, "Mulberry & Saffron"), so brand and product match:
| Role | Hex | Job | Contrast |
|---|---|---|---|
| Mulberry (primary) | #5b2155 | actions, logo, headings | 11.7:1 with white (from the CSS comment) |
| Saffron (accent) | #f2a93b | client-facing buttons, highlights | use ink text on it, 8.4:1 (CSS comment) |
| Ink | #231b24 | body text | 15.8:1 on canvas (CSS comment) |
| Canvas | #faf8f6 | background | |
Contrast ratios are quoted from the project's own CSS comments, not re-measured.
- **Type:** Fraunces (display) and Inter (text); both are already loaded via Google Fonts under the SIL Open Font Licence, free for commercial use. Add a Devanagari face (e.g. Noto Sans Devanagari, also OFL) if Hindi screens ship.
- **Logo brief:** must say "firm date" and "safe money"; must work at 32px app icon, on a WhatsApp profile photo, and on a printed receipt in black and white. Idea: a calendar square with a tick or a padlock-notch, not a lock-and-key cliche. Avoid wedding clichés (kalash, mandap) that tie it to one community, and avoid any competitor mark. Concepts can be made with an image tool; they would be concepts, not a finished logo.

### First five touchpoints
1. **Homepage/first demo screen:** "Dono parivaron ko ek hi date nahi." + one 30-second video + "setup hum karenge".
2. **Pilot welcome card (printed, from the founder):** "Aapka data aapka hai. Roz backup. Kabhi bhi download."
3. **Receipt on WhatsApp:** hall name, amount, balance, receipt no., cancellation terms, "Agreed?" reply, and a small footer "Powered by <name>".
4. **First social post:** a register page next to the app screen with the owner's permission.
5. **Reply to the first complaint:** "Maaf kijiye. Hum aaj hi aapke desk par aate hain." Visit within 24 hours, fix, then write what changed.

## Operations

Business type: a one-founder software subscription sold and set up in person. No web access this session, so **no supplier prices or official pages were verified**; each is marked "confirm" or "get a quote". Costs in `numbers.json` are unchanged estimates.

### 1. The daily cycle (customer-visible steps marked *)
1. Check overnight alerts: failed backups, error logs, failed WhatsApp sends.
2. Reply to owner messages and calls from live pilots (same-day answer).*
3. Pipeline: call or visit 1 to 3 halls: demo with the tablet.*
4. Setup work: enter a new venue's rates and bookings, then reconcile each date against their register photos.*
5. Build or fix one product item from the pilot feedback list.
6. Evening: backup check, log what was learned, plan tomorrow's visits.
Weekly: reconcile every live pilot's calendar against its register; invoice (after month one live).

### 2. Suppliers and services (all unverified; get quotes)
| Need | Options to contact | Open question |
|---|---|---|
| Hosting + database + backup | a major cloud/Postgres host with an India region and daily backups | price per month; data location |
| WhatsApp sending | start with `wa.me` click-to-send links (free, what the demo uses); the official WhatsApp Business API later via an approved provider | per-message price; template approval time |
| Payment collection (UPI, cards) | an Indian payment gateway or plain UPI QR | fee percent; settlement days (CFO assumed ~2%) |
| Devices | one tablet for demos, one spare phone | price quote |
| Legal | a lawyer for terms of service, privacy policy and data-protection compliance | cost, turnaround |
If any quote differs from `numbers.json`, update it and re-run `/founder-cfo`.

### 3. People
Solo founder: sales, setup, support, build. This is the largest risk (see risk 1). Weekly rota for the slow first month:
| Day | Morning | Afternoon | Evening |
|---|---|---|---|
| Mon-Thu | demos/setup visits | build/fixes | support, backup check |
| Fri | pilot check-ins | build | review week metrics |
| Sat | setup visits (halls are open on weekends: ask owners first) | support | off |
| Sun | off, or on-call during an owner's event | | |
Planned hire: a part-time setup/support person when live venues pass about 15 (a judgment, not a computed number). Wage and payroll cost: founder or accountant to set; not in the CFO file.

### 4. Routines (SOPs)
**Setup of a new venue (one page)**
1. Get written consent: data ownership note signed.
2. Photograph the register pages and rate list.
3. Enter halls, slot prices, menu packages, extras, cancellation terms.
4. Enter all future bookings and advances; mark each source line.
5. Read every date back to the owner on the phone; they confirm.
6. Train the manager 30 minutes with a real booking from their register.
7. Explain the alert settings (advance, discount cap) and hand over the printed backup note.
8. Agree the day-3 and day-14 check-ins.

**Handling a double-booking or lost-data complaint**
1. Call the owner within one hour, don't text first.
2. Reconstruct from backup and the register photos.
3. Fix the date, tell the owner exactly what happened.
4. Apply the guarantee terms in writing (if the app was at fault).
5. Write a short post-mortem and fix the cause within a week.

**Weekly reconcile**: for each live venue, compare 4 random bookings and the sum of advances against the register; log mismatches; call the owner about any.

**Closing the day**: backup verified, error log empty, tomorrow's visits confirmed.

### 5. Tools (smallest stack; prices to confirm)
Product repo and deploy host (current code is Next.js); one managed Postgres with backups; an error tracker; a shared spreadsheet or Notion board for the pipeline; WhatsApp Business app for the founder's own line; an accounting tool or an accountant. Don't buy a CRM yet.

### 6. Licences, permits, insurance (confirm each with an authority or professional; rules differ by place)
- Business registration (sole proprietorship, LLP or company) and bank account. Official: the Ministry of Corporate Affairs and local authority sites: confirm.
- GST registration when turnover requires it; GST likely applies to software subscriptions. Confirm with an accountant. Prices in this pack are before tax.
- Data protection: India's digital personal data protection law applies to storing customers' phone numbers and names. Confirm obligations (consent, breach duty, retention) with a lawyer.
- Terms of service, privacy policy, data-processing note signed with each venue.
- Trademark filing for the chosen name.
- Insurance: professional liability / cyber cover; ask a broker if it is available and priced sensibly at this size.
- Shop and establishment or equivalent registration if the founder rents an office; not needed if working from home (confirm).

### 7. Risk register
| # | Risk | Likelihood | Impact | Plan |
|---|---|---|---|---|
| 1 | Founder ill or overloaded during a pilot's wedding weekend | Med | High | on-call plan; second person who can read the backups; avoid starting setups in peak season |
| 2 | App loses or corrupts a booking | Low-Med | Very high | daily off-phone backup, audit log, weekly reconcile; no sale until a real backend exists |
| 3 | Staff keep using only the register | High | High | register alongside for 30 days; manager training; day-14 check; stop selling if day-14 usage <60% |
| 4 | Cash taken at the counter never entered | High | Med | receipts only from the app; monthly owner reconcile; be honest that the app cannot see unentered cash |
| 5 | Poor internet in the hall | Med | Med | offline calendar view and queued saves (not built; must build before the first paid venue) |
| 6 | WhatsApp send fails or numbers blocked | Med | Med | fall back to wa.me link; log each send |
| 7 | Data leak or breach | Low | Very high | minimum data, encryption, access logs, lawyer-reviewed policy, insurance |
| 8 | No pilots sign (trust wall) | Med-High | High | referrals via local CAs and pilot owners; offer a printed backup; slow down |
| 9 | Copy by a bigger player | Med | Med | win one city deeply; switching cost from stored history; verify with competitor research (not done) |
| 10 | Payment gateway fees or rules change | Low | Low | keep UPI QR as fallback |
Cash risk: CFO says about Rs 400,566 is needed before payback; a slow ramp makes this worse.

### Open questions (need the founder)
Real hosting and legal quotes; whether the founder has money for the 12-month gap; who covers the founder's absences; which city and venues first.

## Launch plan

Target launch: **Mon 2027-03-15** (assumption; chosen for the off-season the panel asked for; today is 2026-12-14). Owners: "F" = founder (the only person right now).

### 1. The test before the big costs
**A founding-venue test, paid up front, run before building the full backend.** Cheapest real signal here is a small paid commitment, not a free trial (free trials flatter: the panel's "buy" was mostly free-pilot signups).
- Pitch 20 owner-operators of single halls in Kanpur in person (Jan 4 to Feb 12; wedding season, so only short 15-minute visits, no setups).
- Ask for a refundable **Rs 500 token** to hold one of 5 founding spots (token credited to the first invoice; refund on request).
- **Success line (written now):** at least **4 of 20** pay the token, and at least 2 of them agree to be a named pilot. Panel said 45% would start a free pilot (upper bound), so 4/20 (20%) for a paid token is a deliberately lower bar.
- Read-out: fewer than 2 tokens = go back to `/founder-offer` and `/founder-pricing` (probably the trust wall, not price); 2 to 3 = extend to 20 more owners; 4+ = proceed to build the backend and schedule setups for March.
- Money at risk: demo cost only (estimate Rs 6,000/month travel). Do not spend the Rs 60,000 backend budget until the test passes.

### 2. Countdown (Dec 14, 2026 to Mar 15, 2027)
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

### 3. Launch day run sheet (Mar 15)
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

### 4. First 30 days: numbers and reviews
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

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
