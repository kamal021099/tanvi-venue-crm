"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { addDays } from "date-fns";
import { AlertTriangle, CheckCircle2, Send } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { Button, Card, Field, Input, LinkButton, Select, SectionTitle } from "@/components/ui";
import { quoteMessage } from "@/lib/messages";
import { quoteTotals } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import type { Booking, QuoteSnapshot, Slot } from "@/lib/types";
import { cn, findClashes, money, SLOT_LABEL, waLink, ymd } from "@/lib/utils";

const EVENT_TYPES = ["Wedding", "Reception", "Engagement", "Mehendi + Sangeet", "Tilak", "Birthday", "Mundan", "Corporate", "Other"];

export default function NewPage() {
  return (
    <Suspense fallback={null}>
      <NewBooking />
    </Suspense>
  );
}

function NewBooking() {
  const params = useSearchParams();
  const { halls, packages, extras, settings, bookings, enquiries, role, venue, addBooking, updateEnquiry } = useStore();
  const enquiry = enquiries.find((e) => e.id === params.get("enquiry"));

  const [clientName, setClientName] = useState(enquiry?.name ?? "");
  const [phone, setPhone] = useState(enquiry?.phone ?? "");
  const [eventType, setEventType] = useState(enquiry?.eventType ?? "Wedding");
  const [date, setDate] = useState(params.get("date") ?? enquiry?.eventDate ?? ymd(addDays(new Date(), 14)));
  const [slot, setSlot] = useState<Slot>((params.get("slot") as Slot) ?? enquiry?.slot ?? "evening");
  const [hallId, setHallId] = useState(params.get("hall") ?? halls[0]?.id ?? "");
  const [packageId, setPackageId] = useState(params.get("pkg") ?? packages[0]?.id ?? "");
  const [guests, setGuests] = useState(params.get("guests") ?? String(enquiry?.guests ?? 250));
  const [chosenExtras, setChosenExtras] = useState<string[]>(() => params.get("extras")?.split(",").filter(Boolean) ?? []);
  const [discountPct, setDiscountPct] = useState("0");
  const [gstOn, setGstOn] = useState(settings.gstOnByDefault);
  const [saved, setSaved] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const hall = halls.find((h) => h.id === hallId);
  const pkg = packages.find((p) => p.id === packageId);
  const guestCount = Number(guests) || 0;
  const plates = pkg ? Math.max(guestCount, pkg.minPlates) : 0;
  const discount = Math.min(Number(discountPct) || 0, 50);
  const needsApproval = role === "staff" && discount > settings.staffDiscountCapPct;

  const quote: QuoteSnapshot | null = hall
    ? {
        hallId: hall.id,
        hallName: hall.name,
        hallPrice: hall.slotPrices[slot],
        packageId: pkg?.id ?? null,
        packageName: pkg?.name ?? null,
        pricePerPlate: pkg?.pricePerPlate ?? 0,
        plates,
        extras: extras.filter((e) => chosenExtras.includes(e.id)).map(({ id, name, price }) => ({ id, name, price })),
        discountPct: discount,
        gstOn,
        gstRatePct: settings.gstRatePct,
      }
    : null;
  const totals = quote ? quoteTotals(quote) : null;

  const clashes = hall ? findClashes(bookings, hall.id, date, slot) : [];
  const confirmedClash = clashes.find((c) => c.status === "confirmed");
  const pencilClash = clashes.filter((c) => c.status === "pencil");
  const overCapacity = hall && guestCount > hall.capacity;

  const canSave = !!quote && clientName.trim() && phone.replace(/\D/g, "").length >= 10 && !confirmedClash && date >= ymd(new Date());

  function save() {
    if (!quote || !canSave) return;
    const draft: Omit<Booking, "id" | "createdAt" | "createdBy"> = {
      enquiryId: enquiry?.id,
      clientName: clientName.trim(),
      phone,
      eventType,
      date,
      slot,
      guests: guestCount,
      status: "pencil",
      pencilExpiresOn: ymd(addDays(new Date(), settings.pencilExpiryDays)),
      quote,
      discountApproval: needsApproval ? "pending" : undefined,
    };
    const id = addBooking(draft);
    if (enquiry) updateEnquiry(enquiry.id, { status: "pencil", eventDate: date, slot, guests: guestCount });
    setSaved(id);
  }

  const savedBooking = bookings.find((b) => b.id === saved);

  if (savedBooking) {
    return (
      <div className="pt-6">
        <Card className="text-center">
          <CheckCircle2 className="mx-auto text-emerald-600" size={40} />
          <h1 className="mt-2 font-serif text-xl font-semibold">Date held</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {savedBooking.quote.hallName}, {SLOT_LABEL[savedBooking.slot]} — held for {settings.pencilExpiryDays} days.
          </p>
          {savedBooking.discountApproval === "pending" && (
            <p className="mt-2 rounded-xl bg-amber-50 p-2 text-sm text-amber-900">
              Discount sent to the owner for approval.
            </p>
          )}
          <div className="mt-4 grid gap-2">
            <LinkButton variant="whatsapp" href={waLink(savedBooking.phone, quoteMessage(savedBooking, venue))} target="_blank" rel="noreferrer">
              <Send size={16} /> Send quote on WhatsApp
            </LinkButton>
            <Button variant="secondary" onClick={() => setOpen(savedBooking.id)}>
              Open booking (take advance)
            </Button>
            <Link href="/calendar" className="py-2 text-sm text-maroon">
              Back to calendar
            </Link>
          </div>
        </Card>
        <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
      </div>
    );
  }

  return (
    <div className="pb-24">
      <h1 className="mt-3 font-serif text-xl font-semibold">New quote & hold</h1>
      {enquiry && <p className="text-sm text-ink-soft">From enquiry: {enquiry.name}</p>}
      {params.get("hall") && params.get("guests") && (
        <p className="mt-1 rounded-xl bg-marigold/20 p-2 text-sm text-ink">Filled in from the client&apos;s showcase selection. Add their name and number.</p>
      )}

      <SectionTitle>Client</SectionTitle>
      <Card className="space-y-3">
        <Field label="Name">
          <Input value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="e.g. Sharma family" />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Mobile">
            <Input inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98xxxxxxxx" />
          </Field>
          <Field label="Event">
            <Select value={eventType} onChange={(e) => setEventType(e.target.value)}>
              {EVENT_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </Select>
          </Field>
        </div>
      </Card>

      <SectionTitle>Date & hall</SectionTitle>
      <Card className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Field label="Date">
            <Input type="date" value={date} min={ymd(new Date())} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field label="Slot">
            <Select value={slot} onChange={(e) => setSlot(e.target.value as Slot)}>
              {(Object.keys(SLOT_LABEL) as Slot[]).map((s) => (
                <option key={s} value={s}>
                  {SLOT_LABEL[s]}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {halls.map((h) => {
            const busy = findClashes(bookings, h.id, date, slot);
            const state = busy.some((b) => b.status === "confirmed") ? "booked" : busy.length ? "pencil" : "free";
            return (
              <button
                key={h.id}
                onClick={() => setHallId(h.id)}
                className={cn(
                  "rounded-xl border p-3 text-left text-sm",
                  hallId === h.id ? "border-maroon ring-2 ring-maroon/15" : "border-line",
                )}
              >
                <p className="font-medium">{h.name}</p>
                <p className="text-xs text-ink-soft">
                  {money(h.slotPrices[slot])} · up to {h.capacity}
                </p>
                <p
                  className={cn(
                    "mt-1 text-xs font-semibold",
                    state === "free" ? "text-emerald-700" : state === "pencil" ? "text-amber-700" : "text-red-700",
                  )}
                >
                  {state === "free" ? "Free" : state === "pencil" ? "Pencil held" : "Booked"}
                </p>
              </button>
            );
          })}
        </div>
        {confirmedClash && (
          <Warn>Already confirmed for {confirmedClash.clientName}. Pick another hall, slot or date.</Warn>
        )}
        {!confirmedClash && pencilClash.length > 0 && (
          <Warn>
            Pencil-held by {pencilClash.map((c) => c.clientName).join(", ")}. You can still hold it — whoever pays the advance first gets it.
          </Warn>
        )}
      </Card>

      <SectionTitle>Catering</SectionTitle>
      <Card className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Field label="Package">
            <Select value={packageId} onChange={(e) => setPackageId(e.target.value)}>
              {packages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {money(p.pricePerPlate)}/plate
                </option>
              ))}
              <option value="">No catering</option>
            </Select>
          </Field>
          <Field label="Guests">
            <Input inputMode="numeric" value={guests} onChange={(e) => setGuests(e.target.value.replace(/\D/g, ""))} />
          </Field>
        </div>
        {pkg && guestCount < pkg.minPlates && (
          <p className="text-xs text-amber-700">Minimum {pkg.minPlates} plates for {pkg.name} — charged for {pkg.minPlates}.</p>
        )}
        {overCapacity && <Warn>{hall?.name} seats up to {hall?.capacity}.</Warn>}
        {pkg && <p className="text-xs text-ink-soft">{pkg.items.join(" · ")}</p>}
      </Card>

      <SectionTitle>Decor & add-ons</SectionTitle>
      <Card className="space-y-2">
        {[...extras].sort((a, b) => a.category.localeCompare(b.category)).map((e) => (
          <label key={e.id} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2">
              <input
                type="checkbox"
                className="h-4 w-4 accent-maroon"
                checked={chosenExtras.includes(e.id)}
                onChange={(ev) =>
                  setChosenExtras((c) => (ev.target.checked ? [...c, e.id] : c.filter((x) => x !== e.id)))
                }
              />
              {e.name}
            </span>
            <span className="text-ink-soft">{money(e.price)}</span>
          </label>
        ))}
      </Card>

      <SectionTitle>Discount & tax</SectionTitle>
      <Card className="space-y-3">
        <Field
          label="Discount %"
          hint={
            role === "staff"
              ? needsApproval
                ? `Above your ${settings.staffDiscountCapPct}% limit — the owner will get an approval request.`
                : `You can give up to ${settings.staffDiscountCapPct}% without approval.`
              : "Owner can give any discount."
          }
        >
          <Input inputMode="numeric" value={discountPct} onChange={(e) => setDiscountPct(e.target.value.replace(/\D/g, ""))} />
        </Field>
        <label className="flex items-center justify-between text-sm">
          <span>Add GST ({settings.gstRatePct}%)</span>
          <input type="checkbox" className="h-4 w-4 accent-maroon" checked={gstOn} onChange={(e) => setGstOn(e.target.checked)} />
        </label>
      </Card>

      {totals && (
        <div className="fixed bottom-[72px] left-1/2 z-20 w-full max-w-md -translate-x-1/2 px-4">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-ink p-3 text-white shadow-xl">
            <div>
              <p className="text-[11px] opacity-70">
                Total{totals.discount ? ` (−${money(totals.discount)})` : ""}
              </p>
              <p className="text-lg font-semibold">{money(totals.total)}</p>
            </div>
            <Button onClick={save} disabled={!canSave} className="bg-marigold text-ink hover:bg-marigold/90">
              Hold date
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Warn({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex gap-2 rounded-xl bg-red-50 p-2.5 text-xs text-red-800">
      <AlertTriangle size={14} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
