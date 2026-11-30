"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { addDays } from "date-fns";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Maximize2, X } from "lucide-react";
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

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const price = (text: string) => (showPrices ? text : null);

  function createQuote() {
    const q = new URLSearchParams({ date, slot, guests: String(guestCount) });
    if (hallId) q.set("hall", hallId);
    if (pkgId) q.set("pkg", pkgId);
    if (picked.length) q.set("extras", picked.join(","));
    router.push(`/new?${q.toString()}`);
  }

  return (
    <div className="min-h-dvh bg-cream">
      <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
          <div className="min-w-0">
            <p className="truncate font-serif text-xl font-semibold text-maroon md:text-2xl">{venue.name}</p>
            <p className="text-xs text-ink-soft">{venue.city}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPrices((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-soft"
            >
              {showPrices ? <Eye size={14} /> : <EyeOff size={14} />}
              <span className="hidden sm:inline">{showPrices ? "Prices shown" : "Prices hidden"}</span>
            </button>
            <Link href="/" className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-soft">
              <X size={14} /> Exit
            </Link>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 pb-3">
          {STEPS.map((s, i) => (
            <button
              key={s}
              onClick={() => setStep(i)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
                step === i ? "bg-maroon text-white" : "bg-white text-ink-soft",
              )}
            >
              <span className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[11px]", step === i ? "bg-white/25" : "bg-cream")}>
                {i + 1}
              </span>
              {s}
              {i === 0 && hall && <Check size={14} />}
              {i === 1 && chosen.some((e) => e.category === "decor") && <Check size={14} />}
              {i === 2 && pkg && <Check size={14} />}
              {i === 3 && chosen.some((e) => e.category === "addon") && <Check size={14} />}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-32 pt-5">
        {step === 0 && (
          <>
            <div className="mb-5 grid gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-3">
              <label className="text-sm">
                <span className="mb-1 block text-xs text-ink-soft">Event date</span>
                <input type="date" value={date} min={ymd(new Date())} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-line px-3 py-2" />
              </label>
              <label className="text-sm">
                <span className="mb-1 block text-xs text-ink-soft">Time</span>
                <select value={slot} onChange={(e) => setSlot(e.target.value as Slot)} className="w-full rounded-xl border border-line px-3 py-2">
                  {(Object.keys(SLOT_LABEL) as Slot[]).map((s) => (
                    <option key={s} value={s}>
                      {SLOT_LABEL[s]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                <span className="mb-1 block text-xs text-ink-soft">Guests</span>
                <input inputMode="numeric" value={guests} onChange={(e) => setGuests(e.target.value.replace(/\D/g, ""))} className="w-full rounded-xl border border-line px-3 py-2" />
              </label>
            </div>
            <StepTitle title="Choose your venue" sub={`Availability shown for ${prettyDate(date)}, ${SLOT_LABEL[slot].toLowerCase()}`} />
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
                    badge={booked ? { text: "Booked on this date", tone: "red" } : busy.length ? { text: "Few slots left", tone: "amber" } : { text: "Available", tone: "green" }}
                  >
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {h.highlights.map((x) => (
                        <li key={x} className="rounded-full bg-cream px-2.5 py-1 text-xs text-ink-soft">
                          {x}
                        </li>
                      ))}
                    </ul>
                    {tooSmall && <p className="mt-2 text-xs text-red-700">Seats up to {h.capacity}</p>}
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
                <ItemCard key={e.id} name={e.name} description={e.description} photos={e.photos} stock={e.stock} art={e.art} selected={picked.includes(e.id)} onSelect={() => toggle(e.id)} onView={() => setViewing(e)} price={price(money(e.price))} />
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
                        <span className="text-marigold">•</span>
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
                <ItemCard key={e.id} name={e.name} description={e.description} photos={e.photos} stock={e.stock} art={e.art} selected={picked.includes(e.id)} onSelect={() => toggle(e.id)} onView={() => setViewing(e)} price={price(money(e.price))} />
              ))}
            </Grid>
          </>
        )}

        {step === 4 && (
          <>
            <StepTitle title="Your selection" sub={`${prettyDate(date)} · ${SLOT_LABEL[slot]} · ${guestCount} guests`} />
            {!hall ? (
              <p className="rounded-2xl border border-dashed border-line p-8 text-center text-ink-soft">
                Choose a venue first.{" "}
                <button onClick={() => setStep(0)} className="font-medium text-maroon">
                  Go to venues
                </button>
              </p>
            ) : (
              <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Summary photos={hall.photos} stock={hall.stock} art={hall.art} label="Venue" name={hall.name} price={price(money(hall.slotPrices[slot]))} />
                  {pkg && <Summary photos={pkg.photos} stock={pkg.stock} art={pkg.art} label="Menu" name={pkg.name} price={price(`${plates} × ${money(pkg.pricePerPlate)}`)} />}
                  {chosen.map((e) => (
                    <Summary key={e.id} photos={e.photos} stock={e.stock} art={e.art} label={e.category === "decor" ? "Decor" : "Add-on"} name={e.name} price={price(money(e.price))} onRemove={() => toggle(e.id)} />
                  ))}
                </div>
                {totals && (
                  <div className="h-fit rounded-2xl border border-line bg-white p-5">
                    <p className="font-serif text-lg font-semibold">Estimate</p>
                    {showPrices ? (
                      <>
                        <Line label="Venue" value={money(totals.hall)} />
                        {pkg && <Line label={`Food (${plates} plates)`} value={money(totals.catering)} />}
                        {totals.extras > 0 && <Line label="Decor & add-ons" value={money(totals.extras)} />}
                        <div className="mt-3 flex justify-between border-t border-line pt-3 text-xl font-semibold">
                          <span>Total</span>
                          <span>{money(totals.total)}</span>
                        </div>
                        <p className="mt-1 text-xs text-ink-soft">Before discount and taxes. Final quote will be shared on WhatsApp.</p>
                      </>
                    ) : (
                      <p className="mt-2 text-sm text-ink-soft">Prices are hidden. Our team will share the quote.</p>
                    )}
                    <button onClick={createQuote} className="mt-5 w-full rounded-xl bg-maroon px-4 py-3 font-medium text-white hover:bg-maroon-dark">
                      Create quote
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {step < 4 && (
        <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
            <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-1 rounded-xl px-4 py-2.5 text-sm font-medium text-ink-soft disabled:opacity-30">
              <ArrowLeft size={16} /> Back
            </button>
            {totals && showPrices && (
              <p className="text-center text-sm">
                <span className="text-ink-soft">Estimate </span>
                <span className="font-semibold">{money(totals.total)}</span>
              </p>
            )}
            <button onClick={() => setStep((s) => s + 1)} className="inline-flex items-center gap-1 rounded-xl bg-maroon px-5 py-2.5 text-sm font-medium text-white">
              {step === 3 ? "See selection" : "Next"} <ArrowRight size={16} />
            </button>
          </div>
        </footer>
      )}

      {viewing && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4" onClick={() => setViewing(null)}>
          <button className="ml-auto rounded-full p-2 text-white" aria-label="Close">
            <X size={24} />
          </button>
          <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center" onClick={(e) => e.stopPropagation()}>
            <Visual photos={viewing.photos} stock={viewing.stock} art={viewing.art} alt={viewing.name} className="aspect-[4/3] w-full rounded-2xl" sizes="100vw" />
            <p className="mt-4 font-serif text-2xl font-semibold text-white">{viewing.name}</p>
            <p className="mt-1 text-white/80">{viewing.description}</p>
            {viewing.extra && <p className="mt-2 text-sm text-white/60">{viewing.extra}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function StepTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-4">
      <h1 className="font-serif text-2xl font-semibold md:text-3xl">{title}</h1>
      <p className="text-sm text-ink-soft">{sub}</p>
    </div>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

const badgeTone = {
  green: "bg-emerald-600 text-white",
  amber: "bg-amber-500 text-white",
  red: "bg-red-600 text-white",
};

function ItemCard({
  name,
  description,
  photos,
  stock,
  art,
  price,
  selected,
  disabled,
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
  onSelect: () => void;
  onView: () => void;
  badge?: { text: string; tone: keyof typeof badgeTone };
  children?: React.ReactNode;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => !disabled && onSelect()}
      onKeyDown={(e) => e.key === "Enter" && !disabled && onSelect()}
      className={cn(
        "group relative overflow-hidden rounded-3xl border-2 bg-white text-left transition",
        selected ? "border-maroon shadow-lg" : "border-transparent shadow-sm hover:shadow-md",
        disabled && "cursor-not-allowed opacity-50",
      )}
    >
      <div className="relative">
        <Visual photos={photos} stock={stock} art={art} alt={name} className="aspect-[4/3] w-full" />
        {badge && (
          <span className={cn("absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold", badgeTone[badge.tone])}>{badge.text}</span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onView();
          }}
          className="absolute right-3 top-3 rounded-full bg-black/35 p-2 text-white"
          aria-label="View larger"
        >
          <Maximize2 size={16} />
        </button>
        {selected && (
          <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-maroon text-white shadow-lg">
            <Check size={20} />
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="font-serif text-lg font-semibold">{name}</p>
        {price && <p className="text-sm font-medium text-maroon">{price}</p>}
        <p className="mt-1 text-sm text-ink-soft">{description}</p>
        {children}
      </div>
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
      <div className="flex min-w-0 flex-1 items-start justify-between gap-2 p-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">{label}</p>
          <p className="truncate font-medium">{name}</p>
          {price && <p className="text-sm text-maroon">{price}</p>}
        </div>
        {onRemove && (
          <button onClick={onRemove} className="rounded-full p-1 text-ink-soft hover:bg-cream" aria-label={`Remove ${name}`}>
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-2 flex justify-between text-sm">
      <span className="text-ink-soft">{label}</span>
      <span>{value}</span>
    </div>
  );
}
