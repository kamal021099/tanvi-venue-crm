"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { addDays } from "date-fns";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Maximize2, X } from "lucide-react";
import { Field, Input, Select } from "@/components/ui";
import { Visual } from "@/components/Visual";
import { quoteTotals } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import type { Art, Slot } from "@/lib/types";
import { cn, findClashes, money, prettyDate, SLOT_LABEL, ymd } from "@/lib/utils";

const STEPS = ["Hall", "Decor", "Menu", "Add-ons", "Your selection"] as const;

interface Viewing {
  name: string;
  description: string;
  photos: string[];
  stock: string[];
  art: Art;
  extra?: string;
}

export default function ShowcasePage() {
  const router = useRouter();
  const { venue, halls, packages, extras, bookings, settings } = useStore();
  const [step, setStep] = useState(0);
  const [showPrices, setShowPrices] = useState(true);
  const [date, setDate] = useState(ymd(addDays(new Date(), 30)));
  const [slot, setSlot] = useState<Slot>("evening");
  const [guests, setGuests] = useState("300");
  const [hallId, setHallId] = useState<string | null>(null);
  const [pkgId, setPkgId] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [viewing, setViewing] = useState<Viewing | null>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  const guestCount = Number(guests) || 0;
  const hall = halls.find((h) => h.id === hallId);
  const pkg = packages.find((p) => p.id === pkgId);
  const decor = extras.filter((e) => e.category === "decor");
  const addons = extras.filter((e) => e.category === "addon");
  const chosen = extras.filter((e) => picked.includes(e.id));
  const plates = pkg ? Math.max(guestCount, pkg.minPlates) : 0;

  const totals = hall
    ? quoteTotals({
        hallId: hall.id,
        hallName: hall.name,
        hallPrice: hall.slotPrices[slot],
        packageId: pkg?.id ?? null,
        packageName: pkg?.name ?? null,
        pricePerPlate: pkg?.pricePerPlate ?? 0,
        plates,
        extras: chosen,
        discountPct: 0,
        gstOn: false,
        gstRatePct: settings.gstRatePct,
      })
    : null;

  const done = [
    !!hall,
    chosen.some((e) => e.category === "decor"),
    !!pkg,
    chosen.some((e) => e.category === "addon"),
    false,
  ];

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const price = (text: string) => (showPrices ? text : null);

  function goTo(i: number) {
    setStep(i);
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Move focus to the new step's heading for keyboard and screen-reader users.
    requestAnimationFrame(() => headingRef.current?.querySelector("h1")?.focus());
  }

  function createQuote() {
    const q = new URLSearchParams({ date, slot, guests: String(guestCount) });
    if (hallId) q.set("hall", hallId);
    if (pkgId) q.set("pkg", pkgId);
    if (picked.length) q.set("extras", picked.join(","));
    router.push(`/new?${q.toString()}`);
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="sticky top-0 z-30 border-b border-line bg-canvas/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 pb-2 pt-3">
          <div className="min-w-0">
            <p className="truncate font-serif text-xl font-semibold text-primary md:text-2xl">{venue.name}</p>
            <p className="text-sm text-ink-soft">{venue.city}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={showPrices}
              onClick={() => setShowPrices((s) => !s)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-white px-4 text-sm font-medium text-ink-soft transition-colors duration-150 hover:text-ink"
            >
              {showPrices ? <Eye size={18} aria-hidden /> : <EyeOff size={18} aria-hidden />}
              <span>Prices</span>
              <span className="hidden sm:inline">{showPrices ? "shown" : "hidden"}</span>
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 text-sm font-medium text-ink-soft transition-colors duration-150 hover:text-ink"
            >
              <X size={18} aria-hidden /> Exit
            </Link>
          </div>
        </div>
        <nav aria-label="Steps" className="mx-auto max-w-6xl px-5 pb-3">
          <ol className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]">
            {STEPS.map((s, i) => (
              <li key={s} className="shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={step === i ? "step" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-150",
                    step === i ? "bg-primary text-white" : "bg-white text-ink-soft hover:text-ink",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold",
                      step === i ? "bg-white/25" : done[i] ? "bg-success text-white" : "bg-muted",
                    )}
                    aria-hidden
                  >
                    {done[i] && step !== i ? <Check size={14} strokeWidth={3} /> : i + 1}
                  </span>
                  {s}
                  {done[i] && <span className="sr-only">(chosen)</span>}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-36 pt-6">
        <div ref={headingRef}>
          {step === 0 && (
            <>
              <div className="mb-6 grid gap-4 rounded-2xl border border-line bg-white p-4 sm:grid-cols-3">
                <Field label="Event date">
                  <Input type="date" value={date} min={ymd(new Date())} onChange={(e) => setDate(e.target.value)} />
                </Field>
                <Field label="Time">
                  <Select value={slot} onChange={(e) => setSlot(e.target.value as Slot)}>
                    {(Object.keys(SLOT_LABEL) as Slot[]).map((s) => (
                      <option key={s} value={s}>
                        {SLOT_LABEL[s]}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Guests">
                  <Input inputMode="numeric" value={guests} onChange={(e) => setGuests(e.target.value.replace(/\D/g, ""))} />
                </Field>
              </div>
              <StepTitle title="Choose your venue" sub={`Availability for ${prettyDate(date)}, ${SLOT_LABEL[slot].toLowerCase()}`} />
              <Grid>
                {halls.map((h) => {
                  const busy = findClashes(bookings, h.id, date, slot);
                  const booked = busy.some((b) => b.status === "confirmed");
                  const tooSmall = guestCount > h.capacity;
                  return (
                    <ItemCard
                      key={h.id}
                      name={h.name}
                      description={h.description}
                      photos={h.photos}
                      stock={h.stock}
                      art={h.art}
                      selected={hallId === h.id}
                      disabled={booked}
                      onSelect={() => setHallId(h.id)}
                      onView={() => setViewing({ ...h, extra: h.highlights.join(" · ") })}
                      price={price(`${money(h.slotPrices[slot])} · ${SLOT_LABEL[slot].toLowerCase()}`)}
                      badge={booked ? { text: "Booked on this date", tone: "danger" } : busy.length ? { text: "Few slots left", tone: "warning" } : { text: "Available", tone: "success" }}
                    >
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {h.highlights.map((x) => (
                          <li key={x} className="rounded-full bg-muted px-2.5 py-1 text-xs text-ink-soft">
                            {x}
                          </li>
                        ))}
                      </ul>
                      {tooSmall && <p className="mt-2 text-sm font-medium text-danger-ink">Seats up to {h.capacity}</p>}
                    </ItemCard>
                  );
                })}
              </Grid>
            </>
          )}

          {step === 1 && (
            <>
              <StepTitle title="Decor themes" sub="Pick as many as you like" />
              <Grid>
                {decor.map((e) => (
                  <ItemCard key={e.id} multi name={e.name} description={e.description} photos={e.photos} stock={e.stock} art={e.art} selected={picked.includes(e.id)} onSelect={() => toggle(e.id)} onView={() => setViewing(e)} price={price(money(e.price))} />
                ))}
              </Grid>
            </>
          )}

          {step === 2 && (
            <>
              <StepTitle title="Food menu" sub={`Priced per plate · ${guestCount || "—"} guests`} />
              <Grid>
                {packages.map((p) => (
                  <ItemCard
                    key={p.id}
                    name={p.name}
                    description={p.description}
                    photos={p.photos}
                    stock={p.stock}
                    art={p.art}
                    selected={pkgId === p.id}
                    onSelect={() => setPkgId(pkgId === p.id ? null : p.id)}
                    onView={() => setViewing({ ...p, extra: p.items.join(" · ") })}
                    price={price(`${money(p.pricePerPlate)} per plate · min ${p.minPlates}`)}
                  >
                    <ul className="mt-3 space-y-1 text-sm text-ink">
                      {p.items.map((x) => (
                        <li key={x} className="flex gap-2">
                          <span className="text-accent" aria-hidden>
                            •
                          </span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </ItemCard>
                ))}
              </Grid>
            </>
          )}

          {step === 3 && (
            <>
              <StepTitle title="Add-ons" sub="Optional extras for the day" />
              <Grid>
                {addons.map((e) => (
                  <ItemCard key={e.id} multi name={e.name} description={e.description} photos={e.photos} stock={e.stock} art={e.art} selected={picked.includes(e.id)} onSelect={() => toggle(e.id)} onView={() => setViewing(e)} price={price(money(e.price))} />
                ))}
              </Grid>
            </>
          )}

          {step === 4 && (
            <>
              <StepTitle title="Your selection" sub={`${prettyDate(date)} · ${SLOT_LABEL[slot]} · ${guestCount} guests`} />
              {!hall ? (
                <div className="rounded-2xl border border-dashed border-line-strong p-8 text-center text-ink-soft">
                  <p>Choose a venue first.</p>
                  <button type="button" onClick={() => goTo(0)} className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 font-medium text-primary hover:bg-primary-soft">
                    <ArrowLeft size={18} aria-hidden /> Go to venues
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
                  <div className="grid content-start gap-3 sm:grid-cols-2">
                    <Summary photos={hall.photos} stock={hall.stock} art={hall.art} label="Venue" name={hall.name} price={price(money(hall.slotPrices[slot]))} />
                    {pkg && <Summary photos={pkg.photos} stock={pkg.stock} art={pkg.art} label="Menu" name={pkg.name} price={price(`${plates} × ${money(pkg.pricePerPlate)}`)} />}
                    {chosen.map((e) => (
                      <Summary key={e.id} photos={e.photos} stock={e.stock} art={e.art} label={e.category === "decor" ? "Decor" : "Add-on"} name={e.name} price={price(money(e.price))} onRemove={() => toggle(e.id)} />
                    ))}
                  </div>
                  {totals && (
                    <div className="h-fit rounded-2xl border border-line bg-white p-5 lg:sticky lg:top-40">
                      <p className="font-serif text-xl font-semibold">Estimate</p>
                      {showPrices ? (
                        <div className="tabular">
                          <Line label="Venue" value={money(totals.hall)} />
                          {pkg && <Line label={`Food (${plates} plates)`} value={money(totals.catering)} />}
                          {totals.extras > 0 && <Line label="Decor & add-ons" value={money(totals.extras)} />}
                          <div className="mt-3 flex justify-between border-t border-line pt-3 text-2xl font-semibold">
                            <span>Total</span>
                            <span>{money(totals.total)}</span>
                          </div>
                          <p className="mt-1 text-sm text-ink-soft">Before discount and taxes. The final quote will be shared on WhatsApp.</p>
                        </div>
                      ) : (
                        <p className="mt-2 text-ink-soft">Prices are hidden. Our team will share the quote.</p>
                      )}
                      <button
                        type="button"
                        onClick={createQuote}
                        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 font-semibold text-white transition-colors duration-150 hover:bg-primary-dark"
                      >
                        Create quote <ArrowRight size={18} aria-hidden />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {step < 4 && (
        <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
            <button
              type="button"
              onClick={() => goTo(Math.max(0, step - 1))}
              disabled={step === 0}
              className="inline-flex min-h-12 items-center gap-1.5 rounded-xl px-4 text-sm font-medium text-ink-soft transition-colors duration-150 hover:bg-muted hover:text-ink disabled:opacity-30"
            >
              <ArrowLeft size={18} aria-hidden /> Back
            </button>
            {totals && showPrices && (
              <p className="tabular text-center" aria-live="polite">
                <span className="block text-xs text-ink-soft sm:inline sm:text-sm">Estimate </span>
                <span className="text-lg font-semibold">{money(totals.total)}</span>
              </p>
            )}
            <button
              type="button"
              onClick={() => goTo(step + 1)}
              className="inline-flex min-h-12 items-center gap-1.5 rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-dark"
            >
              {step === 3 ? "See selection" : "Next"} <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </footer>
      )}

      {viewing && <Lightbox item={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}

function Lightbox({ item, onClose }: { item: Viewing; onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      before?.focus?.();
    };
  }, []);

  return (
    <div role="dialog" aria-modal="true" aria-label={item.name} className="fixed inset-0 z-50 flex animate-fade-in flex-col bg-black/90 p-4" onClick={onClose}>
      <button
        ref={closeBtn}
        type="button"
        onClick={onClose}
        className="ml-auto inline-flex h-12 w-12 items-center justify-center rounded-full text-white hover:bg-white/10"
        aria-label="Close"
      >
        <X size={26} aria-hidden />
      </button>
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center" onClick={(e) => e.stopPropagation()}>
        <Visual photos={item.photos} stock={item.stock} art={item.art} alt={item.name} className="aspect-[4/3] w-full rounded-2xl" sizes="100vw" />
        <p className="mt-4 font-serif text-2xl font-semibold text-white">{item.name}</p>
        <p className="mt-1 text-white/85">{item.description}</p>
        {item.extra && <p className="mt-2 text-sm text-white/70">{item.extra}</p>}
      </div>
    </div>
  );
}

function StepTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-5">
      <h1 tabIndex={-1} className="font-serif text-3xl font-semibold tracking-tight outline-none md:text-4xl">
        {title}
      </h1>
      <p className="mt-1 text-ink-soft">{sub}</p>
    </div>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

const badgeTone = {
  success: "bg-success text-white",
  warning: "bg-warning text-white",
  danger: "bg-danger text-white",
};

/**
 * Selectable card. The whole card is one toggle button (stretched over the card);
 * the "view larger" and photo arrows sit above it, so no button is nested in another.
 */
function ItemCard({
  name,
  description,
  photos,
  stock,
  art,
  price,
  selected,
  disabled,
  multi,
  onSelect,
  onView,
  badge,
  children,
}: {
  name: string;
  description: string;
  photos: string[];
  stock: string[];
  art: Art;
  price: string | null;
  selected: boolean;
  disabled?: boolean;
  multi?: boolean;
  onSelect: () => void;
  onView: () => void;
  badge?: { text: string; tone: keyof typeof badgeTone };
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-3xl border-2 bg-white text-left transition-shadow duration-200",
        selected ? "border-primary shadow-lg shadow-primary/10" : "border-transparent shadow-sm hover:shadow-md",
        disabled && "opacity-60",
      )}
    >
      <div className="relative">
        <Visual photos={photos} stock={stock} art={art} alt={name} className="aspect-[4/3] w-full" />
        {badge && (
          <span className={cn("pointer-events-none absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-xs font-semibold shadow-sm", badgeTone[badge.tone])}>
            {badge.text}
          </span>
        )}
        <button
          type="button"
          onClick={onView}
          className="absolute right-2 top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white transition-colors duration-150 hover:bg-black/65"
          aria-label={`View ${name} larger`}
        >
          <Maximize2 size={18} aria-hidden />
        </button>
      </div>
      <div className="p-4 pb-16">
        <p className="font-serif text-xl font-semibold">{name}</p>
        {price && <p className="tabular font-medium text-primary">{price}</p>}
        <p className="mt-1 text-sm text-ink-soft">{description}</p>
        {children}
      </div>
      {/* Select toggle: a real button, visually the card's footer, and stretched under the photo controls. */}
      <button
        type="button"
        onClick={onSelect}
        disabled={disabled}
        aria-pressed={selected}
        aria-label={`${selected ? "Selected" : multi ? "Add" : "Choose"} ${name}`}
        className="absolute inset-0 z-0 flex items-end justify-end rounded-3xl p-4 disabled:cursor-not-allowed"
      >
        <span
          className={cn(
            "inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors duration-150",
            selected ? "bg-primary text-white" : disabled ? "bg-muted text-ink-soft" : "bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white",
          )}
        >
          {selected ? (
            <>
              <Check size={18} strokeWidth={3} aria-hidden /> Selected
            </>
          ) : disabled ? (
            "Not available"
          ) : multi ? (
            "Add"
          ) : (
            "Choose"
          )}
        </span>
      </button>
    </div>
  );
}

function Summary({
  photos,
  stock,
  art,
  label,
  name,
  price,
  onRemove,
}: {
  photos: string[];
  stock: string[];
  art: Art;
  label: string;
  name: string;
  price: string | null;
  onRemove?: () => void;
}) {
  return (
    <div className="flex overflow-hidden rounded-2xl border border-line bg-white">
      <Visual photos={photos} stock={stock} art={art} alt={name} className="h-24 w-28 shrink-0" showSampleTag={false} sizes="112px" />
      <div className="flex min-w-0 flex-1 items-start justify-between gap-1 p-3 pr-1">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{label}</p>
          <p className="truncate font-medium">{name}</p>
          {price && <p className="tabular text-sm text-primary">{price}</p>}
        </div>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="-mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-muted hover:text-ink"
            aria-label={`Remove ${name}`}
          >
            <X size={18} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-2 flex justify-between gap-3">
      <span className="text-ink-soft">{label}</span>
      <span>{value}</span>
    </div>
  );
}
