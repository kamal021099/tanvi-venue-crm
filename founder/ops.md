# Operations: how Venue Bookings runs on day one

Business type: a one-founder software subscription sold and set up in person. No web access this session, so **no supplier prices or official pages were verified**; each is marked "confirm" or "get a quote". Costs in `numbers.json` are unchanged estimates.

## 1. The daily cycle (customer-visible steps marked *)
1. Check overnight alerts: failed backups, error logs, failed WhatsApp sends.
2. Reply to owner messages and calls from live pilots (same-day answer).*
3. Pipeline: call or visit 1 to 3 halls: demo with the tablet.*
4. Setup work: enter a new venue's rates and bookings, then reconcile each date against their register photos.*
5. Build or fix one product item from the pilot feedback list.
6. Evening: backup check, log what was learned, plan tomorrow's visits.
Weekly: reconcile every live pilot's calendar against its register; invoice (after month one live).

## 2. Suppliers and services (all unverified; get quotes)
| Need | Options to contact | Open question |
|---|---|---|
| Hosting + database + backup | a major cloud/Postgres host with an India region and daily backups | price per month; data location |
| WhatsApp sending | start with `wa.me` click-to-send links (free, what the demo uses); the official WhatsApp Business API later via an approved provider | per-message price; template approval time |
| Payment collection (UPI, cards) | an Indian payment gateway or plain UPI QR | fee percent; settlement days (CFO assumed ~2%) |
| Devices | one tablet for demos, one spare phone | price quote |
| Legal | a lawyer for terms of service, privacy policy and data-protection compliance | cost, turnaround |
If any quote differs from `numbers.json`, update it and re-run `/founder-cfo`.

## 3. People
Solo founder: sales, setup, support, build. This is the largest risk (see risk 1). Weekly rota for the slow first month:
| Day | Morning | Afternoon | Evening |
|---|---|---|---|
| Mon-Thu | demos/setup visits | build/fixes | support, backup check |
| Fri | pilot check-ins | build | review week metrics |
| Sat | setup visits (halls are open on weekends: ask owners first) | support | off |
| Sun | off, or on-call during an owner's event | | |
Planned hire: a part-time setup/support person when live venues pass about 15 (a judgment, not a computed number). Wage and payroll cost: founder or accountant to set; not in the CFO file.

## 4. Routines (SOPs)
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

## 5. Tools (smallest stack; prices to confirm)
Product repo and deploy host (current code is Next.js); one managed Postgres with backups; an error tracker; a shared spreadsheet or Notion board for the pipeline; WhatsApp Business app for the founder's own line; an accounting tool or an accountant. Don't buy a CRM yet.

## 6. Licences, permits, insurance (confirm each with an authority or professional; rules differ by place)
- Business registration (sole proprietorship, LLP or company) and bank account. Official: the Ministry of Corporate Affairs and local authority sites: confirm.
- GST registration when turnover requires it; GST likely applies to software subscriptions. Confirm with an accountant. Prices in this pack are before tax.
- Data protection: India's digital personal data protection law applies to storing customers' phone numbers and names. Confirm obligations (consent, breach duty, retention) with a lawyer.
- Terms of service, privacy policy, data-processing note signed with each venue.
- Trademark filing for the chosen name.
- Insurance: professional liability / cyber cover; ask a broker if it is available and priced sensibly at this size.
- Shop and establishment or equivalent registration if the founder rents an office; not needed if working from home (confirm).

## 7. Risk register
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

## Open questions (need the founder)
Real hosting and legal quotes; whether the founder has money for the 12-month gap; who covers the founder's absences; which city and venues first.
