# Pricing: Venue Bookings

Basis: 20 simulated buyers (`founder/panel/`), no verified competitor prices (research was blocked, see `competitors.md`), no CFO numbers yet. All amounts are Rs per month. **Simulated answers pick what to test; they are not proof.**

## Panel price range (see `pricing-curve.md`; the tool prints "$" but the answers are Rs)
Acceptable range Rs 315 to Rs 2,994. Least resistance about Rs 316, indifference point about Rs 1,004. Median answers: too cheap 299, a bargain 800, getting expensive 2,499, too expensive 4,999. The assumed Rs 1,999 sits inside the range but near the "getting expensive" point of several buyers (P001, P007, P014, P017).

## 1. The price
**Rs 1,499 per venue per month, flat for all halls in the venue** (annual option Rs 14,999). Reasons:
- Inside the range and under the median "getting expensive" point (Rs 2,499).
- Fixes the clearest price complaint: per-hall pricing made a 3-hall owner see about Rs 6,000/month (P011, P015, P016). Two buyers asked for one flat price.
- Margin and break-even: **not computed.** `founder/numbers.json` does not exist yet; `/founder-cfo` must test Rs 1,499 against hosting, support and onboarding cost. Do not treat this price as final until it does.

## 2. Ladder (hypothesis)
| Rung | Price | Includes | Reason to step up |
|---|---|---|---|
| Starter | Rs 799 | calendar, holds, clash warnings, 1 user | the cheap entry for the "bargain" buyers |
| Standard | Rs 1,499 | + quotes/receipts on WhatsApp, dues, owner approval, all halls, 3 users | the core promise |
| Plus | Rs 2,999 | + Show-client showcase, backup export, daily WhatsApp summary, in-person staff training | the "trust and handholding" buyers asked for this |

## 3. Opening offer
"Founding venue" pilot: first 30 days free **with setup done for you** (rates and current bookings loaded, checked against the paper register), limited to the first 5 venues in Kanpur, closing on a date the founder sets. Then Rs 1,499. No fake "was" prices. Start it in the off-season: 3 of 20 buyers said wedding season is the wrong time.

## 4. What to test with real buyers
Two prices: Rs 999 vs Rs 1,999, flat per venue, shown to 10 owners each in person, with a paid commitment (token of Rs 500 to hold a founding spot) rather than a "would you". Compare token take-up, not opinions.

## 5. Top price/value objections, verbatim (simulated buyers)
- "Rs 1,999 every month for one hall is Rs 24,000 a year for something my diary and WhatsApp do for free." (P003)
- "Two thousand a month per hall means six thousand a month for my three halls, seventy thousand a year, for something my diary and WhatsApp already do for free." (P015)
- Price was not the main blocker for most: trust (5), habit (5) and timing (3) outnumbered price (2). Fix backup/data-ownership and handholding before discounting.
