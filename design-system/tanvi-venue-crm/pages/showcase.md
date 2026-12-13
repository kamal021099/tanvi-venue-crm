# Page override — `/showcase` (client-facing)

Overrides `../MASTER.md` for the full-screen showcase that families browse on a tablet or laptop. Anything not listed here follows Master.

| Topic | Rule on this page |
|---|---|
| Audience | Families, not staff: no jargon ("pencil", "clash"). Use "Available", "Few slots left", "Booked on this date" |
| Chrome | No staff header or bottom nav. Venue name, **Prices** toggle (`aria-pressed`), **Exit** |
| Width | `max-w-6xl`; card grid `sm:grid-cols-2 lg:grid-cols-3`, `gap-5` |
| Type | Step title `font-serif text-3xl md:text-4xl`; card name `text-xl` serif |
| Targets | Primary footer buttons `min-h-12` (48px), since tablets are used at arm's length |
| Steps | `<ol>` of buttons with `aria-current="step"`; finished steps show a green ✓ plus sr-only "(chosen)". Changing step moves focus to the step `h1` |
| Cards | Stretched `<button aria-pressed>` covering the card, labelled "Choose" / "Add" / "Selected" / "Not available". View-larger and photo arrows sit above at `z-10` |
| Badges on photos | Solid `success` / `warning` / `danger` with white text (≥ 5.8:1). Never the soft variants on a photo |
| Photo tags | `bg-black/55` with white text (4.7:1 worst case on a white photo) |
| Prices | Hidden mode removes every price, including the footer estimate. The selection screen then says the team will share the quote |
| Lightbox | `role="dialog"`, Escape closes, focus starts on Close and returns to the trigger |
| Hand-off | **Create quote** carries hall, slot, date, guests, package and extras into `/new?…` |
