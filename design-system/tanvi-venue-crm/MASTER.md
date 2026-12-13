# Design system — Venue Bookings (tanvi-venue-crm)

Source of truth for how this app looks and behaves. Read this before you build or restyle a screen.
If `pages/<page>.md` exists for the page you're working on, its rules override this file.

- **Product:** a CRM for Indian banquet halls and wedding venues. Staff and owners use it on phones, sometimes on a laptop at the front desk. Families see the **showcase** on a tablet or laptop.
- **Stack:** Next.js 16 (App Router, `cacheComponents`), React 19, Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`), lucide-react icons, `next/font`.
- **Origin:** written on 14 Dec 2026 from a `ui-ux-pro-max` audit of the whole app. That skill's search database (`scripts/search.py`, `data/*.csv`) isn't installed in this repo; only its `SKILL.md` is. So the palette and fonts come from reasoning plus measured contrast, not from a database match. If the skill is installed later, run `--design-system "banquet venue booking CRM wedding"` and compare it with this file before changing anything.

---

## 1. Colour: "Mulberry & Saffron"

Tokens are named by **role**, not by hue, so a future re-theme only edits the `@theme` block in `globals.css`.
Components must not contain raw hex values or Tailwind palette colours (`amber-500`, `emerald-600`, …). The only exception is the print sheet (`PrintArea.tsx`), which is black on white.

| Token | Hex | Use | Measured contrast |
|---|---|---|---|
| `primary` | `#5b2155` | Primary buttons, active nav, selection, links | 11.7:1 with white |
| `primary-dark` | `#45183f` | Primary hover/pressed | — |
| `primary-soft` | `#f5eaf3` | Active nav pill, selected card tint, alert stat tiles | primary text on it 10.0:1 |
| `accent` | `#f2a93b` | Saffron. Client-facing calls to action only ("Show client", "Hold date") | **ink text only**, 8.4:1 |
| `accent-soft` | `#fdf1dc` | Accent tint | — |
| `canvas` | `#faf8f6` | Page background | — |
| `muted` | `#f1ece8` | Chips, inset rows, date tiles | ink-soft on it 6.1:1 |
| `ink` | `#231b24` | Body text | 15.8:1 on canvas |
| `ink-soft` | `#5e5461` | Secondary text, labels, meta | 6.8:1 on canvas |
| `line` | `#e7e0e4` | **Decorative** card borders and dividers only | 1.3:1 (not for controls) |
| `line-strong` | `#958a94` | Input/control borders, unfilled checkboxes | 3.3:1 on white. **Always at full strength:** at 70% opacity it drops to 2.2:1 and fails |

Neutrals carry a slight plum tint so they sit with the primary.

**Status colours:** use the `*-soft` background with `*-ink` text for badges, or the solid colour with white text for overlays on photos.

| Status | solid / soft / ink | Meaning |
|---|---|---|
| success | `#1d7348` / `#e2f3ea` / `#17603c` | Confirmed, booked, free slot, paid |
| warning | `#9a5200` / `#fdf0d9` / `#7d4300` | Pencil hold, approval pending, minimum plates |
| danger | `#b3261e` / `#fce8e6` / `#921c16` | Clash, expiring, overdue, destructive |
| info | — / `#e3eefa` / `#1d4f7a` | Enquiry "new" |
| quoted | — / `#dff2f0` / `#0f5e58` | Enquiry "quoted" (teal, kept apart from the mulberry primary) |
| neutral | — / `#eeeaec` / `#554c57` | Completed, lost |
| whatsapp | `#13723f` (dark `#0e5a31`) | WhatsApp actions only. 6.0:1 with white |

**Why mulberry:** it reads as festive and royal for weddings, and it stays clearly apart from the green/amber/red status colours, so status never looks like a brand accent. The previous maroon sat too close to the danger red.

To re-check contrast after changing any value, run the WCAG ratio script pattern recorded in §8.

## 2. Typography

| Role | Font | Notes |
|---|---|---|
| Display (`font-serif`) | **Fraunces** (`next/font/google`, variable `--font-display`) | Venue name, page `h1`s, sheet titles, showcase cards |
| UI/body (`font-sans`) | **Inter** (`--font-body`) | Everything else |

- **Minimum size 12px** (`text-xs`). Never use `text-[10px]` or `text-[11px]`.
- **Inputs are 16px on phones** (`text-base sm:text-sm`), which stops iOS zooming into a field on focus.
- Money, dates and counts use the `.tabular` class (tabular-nums) so columns line up.
- Scale: page `h1` is `font-serif text-2xl` (showcase: `text-3xl md:text-4xl`). Section labels are `text-xs uppercase tracking-wider text-ink-soft`. List titles are `font-medium`; list meta is `text-sm text-ink-soft`.
- If you need Hindi or Devanagari labels, add a Devanagari face (e.g. Mukta or Hind) as a fallback in `--font-body`. Fraunces and Inter don't cover Devanagari.

## 3. Shape, spacing, motion

- **Radius:** controls use `rounded-xl` (12px), cards and list rows `rounded-2xl` (16px), sheets and showcase cards `rounded-3xl`. Pills and chips are `rounded-full`.
- **Touch targets:** every interactive element is **≥ 44×44px**: `min-h-11`, or `h-11 w-11` for icon buttons. Small visual chips keep a 44px hit area (see the photo-remove button in `PhotoManager`). In flex rows, add `shrink-0` to icon buttons so they can't be squeezed. This happened to the header icons at a 375px viewport.
- **Spacing:** sections use `mt-6` (`mt-4` when the heading has an action link). Lists use `space-y-2`. Card padding is `p-3` for list rows and `p-4` for forms.
- **Motion:** 150ms colour transitions on interactive elements. The sheet enters with `animate-sheet-in` (220ms, ease-out); the backdrop uses `animate-fade-in`. `prefers-reduced-motion` turns all animation off (`globals.css`).

## 4. Layout

- **Phones / tablets (< `lg`):** sticky header (venue name, "Show client", dues and settings icons, Owner/Staff switch) and a fixed 5-item bottom nav with the raised **New** button in the middle. Content is `max-w-md`, widening to `sm:max-w-xl`.
- **Desktop (`lg`+):** 264px sticky sidebar with every section (including Dues and Settings), a **New quote & hold** button at the top, and **Show client** plus the role switch at the bottom. Content is `lg:max-w-3xl`. The calendar goes two-column (month on the left, day detail on the right).
- Bottom action bars inside a page use **`sticky`**, not `fixed`, so they track the content column at any width (see the totals bar in `/new`).
- A **"Skip to content"** link is the first focusable element.
- `/showcase` is full-screen with no staff chrome: `max-w-6xl`, card grid `sm:2 / lg:3`, and a fixed Back / Estimate / Next footer.

## 5. Components (`src/components/ui.tsx`)

Use these instead of hand-rolled classes:

| Component | Rule it enforces |
|---|---|
| `Button`, `LinkButton`, `buttonClass(variant, size)` | 44px minimum height; variants `primary`, `accent`, `secondary`, `ghost`, `danger`, `whatsapp`. Use `buttonClass` on a `next/link` `Link` |
| `IconButton` | 44×44, requires `label` (becomes `aria-label` and `title`) |
| `Chips` | Filter/tab pills with `aria-pressed`; scroll sideways on phones, wrap on desktop |
| `PageTitle`, `SectionTitle`, `sectionLinkClass` | Heading hierarchy (`h1` per page, `h2` per section); section links padded to 44px |
| `ListRow` | Tappable row: title, sub, trailing content, chevron |
| `Stat` | Number tile; `tone="alert"` when it needs attention |
| `Field` (+ `hint`, `error`) | Visible label always; the error sits under the field with an icon and `role="alert"` |
| `Input`, `Select`, `Textarea` | 16px text on phones, `line-strong` border, focus ring |
| `CheckRow` | Checkbox plus label as one 44px row |
| `StatusBadge`, `Pill` | Status colour plus text, never colour alone |
| `Notice` | Tinted message with an icon (danger, warning, success, info). `live` makes it announce |
| `Sheet` | Modal: `role="dialog"`, labelled, Escape closes, focus moves in, Tab stays in, focus returns, page doesn't scroll behind |
| `Empty` | Empty state with an icon |

## 6. Interaction and accessibility rules

1. **Never convey meaning by colour alone.** Status is a badge with text. A calendar clash is a ⚠ icon plus "clash" in the day's `aria-label`. Overdue items say "Overdue since …".
2. **Every toggle exposes its state:** `aria-pressed` (chips, role switch, hall picker, showcase cards, price toggle) or `aria-current` (nav `page`, showcase stepper `step`).
3. **No nested interactive elements.** A selectable card is a stretched `<button>` underneath; secondary controls (view larger, photo arrows) sit above it with `z-10`. See `ItemCard` in `showcase/page.tsx`.
4. **Icon-only controls always carry a label that names the thing** ("Call Neha Awasthi", "Delete Rajmahal Hall"), not just "Delete".
5. **Destructive actions confirm first:** releasing a hold, cancelling a booking, marking a lead lost, deleting a rate-card item.
6. **Disabled submit buttons explain why.** The quote form keeps **Hold date** tappable; on tap it shows the first blocking reason in the totals bar and field-level errors.
7. **Search inputs** get an `aria-label` (a placeholder is not a label) and an `aria-live` result count.
8. **Dialogs and lightboxes** close on Escape and return focus to the control that opened them.
9. **Loading:** show a skeleton (`aria-busy`), not a bare "Loading…".

## 7. Audit record (14 Dec 2026): what was wrong and what fixed it

| # | Priority (skill) | Finding | Fix |
|---|---|---|---|
| 1 | Accessibility | White on amber "Few slots left" badge was **2.15:1**; WhatsApp green was 3.49:1 (white text) and 3.24:1 (as text) | Status solids rebuilt (≥5.8:1); dedicated `whatsapp` token |
| 2 | Accessibility | Input borders `#e8dfd2` on white were **1.32:1** (controls need 3:1) | `line-strong` at full strength (3.3:1); `line` restricted to decoration |
| 3 | Accessibility | No visible keyboard focus on buttons | Global `:focus-visible` outline in `primary` |
| 4 | Accessibility | Sheet had no dialog semantics, no Escape, no focus management; same for the showcase lightbox | `Sheet` and `Lightbox` rebuilt as modal dialogs |
| 5 | Accessibility | Showcase card was `role="button"` containing another button; Space key didn't select | Stretched real `<button>` pattern |
| 6 | Accessibility | Calendar clash shown only as a red dot; days had no accessible name | ⚠ icon, legend, per-day `aria-label` |
| 7 | Accessibility | Toggles (role switch, filters, hall picker) had no pressed state; nav had no `aria-current` | `aria-pressed` / `aria-current` everywhere |
| 8 | Touch | Many targets were 28–36px (filter pills, header icons, calendar arrows, enquiry actions, photo remove at 16px, sheet close) | 44px minimum across the app, checked at a 375px viewport |
| 9 | Typography | `text-[10px]` / `text-[11px]` throughout; inputs at 14px triggered iOS zoom | 12px minimum; 16px inputs on phones |
| 10 | Typography | System fonts plus Georgia fallback | Fraunces + Inter via `next/font` (self-hosted, `display: swap`) |
| 11 | Style | Raw hex (`#1f9d55`) and raw Tailwind palette colours in components; colour-named tokens (`maroon`, `cream`) | Semantic role tokens only |
| 12 | Style | A bare "WA" text link stood in for WhatsApp | Icon plus "WhatsApp" label |
| 13 | Layout | Desktop was a phone-width column; Dues and Settings reachable only by small header icons | `lg` sidebar layout; two-column calendar |
| 14 | Layout | Quote totals bar was `fixed` and assumed `max-w-md` | `sticky` within the content column |
| 15 | Forms | Search had placeholder only; rate-card name fields had no labels | `aria-label` / visible `Field` labels |
| 16 | Forms | "Hold date" and "Save enquiry" silently disabled with no reason | Field-level errors plus a blocking reason on tap |
| 17 | Forms | Delete, cancel, release and mark-lost acted instantly | Confirm dialogs |
| 18 | Animation | Sheets popped in at 0ms; no reduced-motion handling | Sheet/fade keyframes; reduced-motion override |

**Known and left alone:** in dev, Next.js logs "Could not validate that a segment in your UI has instant navigation" for routes such as `/` and `/new`. It predates this redesign: it comes from `cacheComponents` plus the shell's client-only hydration gate in `AppShell.tsx`. See `node_modules/next/dist/docs/01-app/02-guides/instant-navigation.md` before changing it.

## 8. Pre-delivery checklist for any UI change

- [ ] Only role tokens from §1. No hex values or `amber-*`/`emerald-*` in components.
- [ ] New text/background pair? Compute its WCAG ratio: text ≥ 4.5:1, control borders and icons ≥ 3:1. Remember that opacity modifiers (`/70`) lower contrast.
- [ ] Every interactive element is ≥ 44×44 at a **375px** viewport (icon buttons in flex rows have `shrink-0`).
- [ ] No horizontal page scroll at 375px (scroll is allowed only inside `overflow-x-auto` chip rows).
- [ ] Text ≥ 12px; inputs 16px on phones; money uses `.tabular`.
- [ ] Toggles have `aria-pressed`/`aria-current`; icon buttons have a specific `aria-label`.
- [ ] Status and alerts carry an icon or text, not only colour.
- [ ] Dialogs: Escape, focus in/out, no background scroll.
- [ ] Destructive actions confirm; disabled actions explain why.
- [ ] Checked at phone width (bottom nav) **and** `lg` (sidebar).

**How these checks were run here:** contrast came from a small Python script implementing the WCAG relative-luminance formula. Layout, overflow and tap-target sizes came from headless Edge driven over the Chrome DevTools Protocol from Node 24, with the viewport set to 390×844 and to 1366×900. The script read `document.documentElement.scrollWidth` and listed any button, link or input under 40px. In Git Bash, set `MSYS_NO_PATHCONV=1` when passing URL paths like `/` as arguments, or they turn into Windows paths. Turbopack sometimes serves stale CSS after an edit to `globals.css`; touch the file and reload.
