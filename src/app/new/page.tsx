"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { addDays } from "date-fns";
import { CheckCircle2, Send } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { Button, Card, CheckRow, Field, Input, LinkButton, Notice, PageTitle, SectionTitle, Select } from "@/components/ui";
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
  const [tried, setTried] = useState(false);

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

  const nameError = !clientName.trim() ? "Enter the client's name." : null;
  const phoneError = phone.replace(/\D/g, "").length < 10 ? "Enter a 10-digit mobile number." : null;
  const dateError = date < ymd(new Date()) ? "Pick today or a later date." : null;
  // Blocking problems, in the order they appear on the page.
  const blockers = [nameError, phoneError, dateError, confirmedClash ? "This slot is already confirmed." : null, !hall ? "Choose a hall." : null].filter(
    Boolean,
  ) as string[];
  const canSave = !!quote && blockers.length === 0;

  function save() {
    setTried(true);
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
        <Card className="p-6 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-soft">
            <CheckCircle2 className="text-success" size={32} aria-hidden />
          </span>
          <h1 className="mt-3 font-serif text-2xl font-semibold" role="status">
            Date held
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            {savedBooking.quote.hallName}, {SLOT_LABEL[savedBooking.slot]} — held for {settings.pencilExpiryDays} days.
          </p>
          {savedBooking.discountApproval === "pending" && (
            <Notice tone="warning" className="mt-3 text-left">
              Discount sent to the owner for approval.
            </Notice>
          )}
          <div className="mt-5 grid gap-2">
            <LinkButton variant="whatsapp" href={waLink(savedBooking.phone, quoteMessage(savedBooking, venue))} target="_blank" rel="noreferrer">
              <Send size={18} aria-hidden /> Send quote on WhatsApp
            </LinkButton>
            <Button variant="secondary" onClick={() => setOpen(savedBooking.id)}>
              Open booking (take advance)
            </Button>
            <Link href="/calendar" className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-primary">
              Back to calendar
            </Link>
          </div>
        </Card>
        <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
      </div>
    );
  }

  return (
    <div>
      <PageTitle sub={enquiry ? `From enquiry: ${enquiry.name}` : undefined}>New quote & hold</PageTitle>
      {params.get("hall") && params.get("guests") && (
        <Notice tone="info" className="mt-3">
          Filled in from the client&apos;s showcase selection. Add their name and number.
        </Notice>
      )}

      <SectionTitle>Client</SectionTitle>
      <Card className="space-y-3">
        <Field label="Name" error={tried && nameError}>
          <Input value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="e.g. Sharma family" aria-invalid={tried && !!nameError} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Mobile" error={tried && phoneError}>
            <Input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98xxxxxxxx" aria-invalid={tried && !!phoneError} />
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
        <div className="grid grid-cols-2 gap-3">
          <Field label="Date" error={tried && dateError}>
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
        <fieldset>
          <legend className="mb-1 text-sm font-medium">Hall</legend>
          <div className="grid grid-cols-2 gap-2">
            {halls.map((h) => {
              const busy = findClashes(bookings, h.id, date, slot);
              const state = busy.some((b) => b.status === "confirmed") ? "booked" : busy.length ? "pencil" : "free";
              const sel = hallId === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  aria-pressed={sel}
                  onClick={() => setHallId(h.id)}
                  className={cn(
                    "relative rounded-xl border p-3 text-left text-sm transition-colors duration-150",
                    sel ? "border-primary bg-primary-soft/50 ring-2 ring-primary/20" : "border-line hover:border-line-strong",
                  )}
                >
                  {sel && <CheckCircle2 size={18} className="absolute right-2 top-2 text-primary" aria-hidden />}
                  <p className="pr-5 font-medium">{h.name}</p>
                  <p className="tabular text-xs text-ink-soft">
                    {money(h.slotPrices[slot])} · up to {h.capacity}
                  </p>
                  <p
                    className={cn(
                      "mt-1.5 inline-block rounded-full px-2 py-0.5 text-xs font-semibold",
                      state === "free" ? "bg-success-soft text-success-ink" : state === "pencil" ? "bg-warning-soft text-warning-ink" : "bg-danger-soft text-danger-ink",
                    )}
                  >
                    {state === "free" ? "Free" : state === "pencil" ? "Pencil held" : "Booked"}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>
        {confirmedClash && (
          <Notice tone="danger" live>
            Already confirmed for {confirmedClash.clientName}. Pick another hall, slot or date.
          </Notice>
        )}
        {!confirmedClash && pencilClash.length > 0 && (
          <Notice tone="warning">
            Pencil-held by {pencilClash.map((c) => c.clientName).join(", ")}. You can still hold it — whoever pays the advance first gets it.
          </Notice>
        )}
      </Card>

      <SectionTitle>Catering</SectionTitle>
      <Card className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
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
          <Notice tone="warning">
            Minimum {pkg.minPlates} plates for {pkg.name} — charged for {pkg.minPlates}.
          </Notice>
        )}
        {overCapacity && (
          <Notice tone="danger">
            {hall?.name} seats up to {hall?.capacity}.
          </Notice>
        )}
        {pkg && <p className="text-sm text-ink-soft">{pkg.items.join(" · ")}</p>}
      </Card>

      <SectionTitle>Decor & add-ons</SectionTitle>
      <Card className="py-2">
        {[...extras]
          .sort((a, b) => a.category.localeCompare(b.category))
          .map((e) => (
            <CheckRow
              key={e.id}
              checked={chosenExtras.includes(e.id)}
              onChange={(on) => setChosenExtras((c) => (on ? [...c, e.id] : c.filter((x) => x !== e.id)))}
              aside={money(e.price)}
            >
              {e.name}
            </CheckRow>
          ))}
      </Card>

      <SectionTitle>Discount & tax</SectionTitle>
      <Card className="space-y-2">
        <Field
          label="Discount %"
          hint={
            role === "staff"
              ? needsApproval
                ? undefined
                : `You can give up to ${settings.staffDiscountCapPct}% without approval.`
              : "Owner can give any discount (max 50%)."
          }
        >
          <Input inputMode="numeric" value={discountPct} onChange={(e) => setDiscountPct(e.target.value.replace(/\D/g, ""))} />
        </Field>
        {needsApproval && (
          <Notice tone="warning">
            Above your {settings.staffDiscountCapPct}% limit — the owner will get an approval request.
          </Notice>
        )}
        <CheckRow checked={gstOn} onChange={setGstOn}>
          Add GST ({settings.gstRatePct}%)
        </CheckRow>
      </Card>

      {totals && (
        <div className="sticky bottom-[calc(env(safe-area-inset-bottom)+72px)] z-20 mt-6 lg:bottom-6">
          <div className="rounded-2xl bg-ink p-3 text-white shadow-xl shadow-ink/20">
            <div className="flex items-center justify-between gap-3">
              <div aria-live="polite">
                <p className="text-xs text-white/75">Total{totals.discount ? ` (−${money(totals.discount)} discount)` : ""}</p>
                <p className="tabular text-xl font-semibold">{money(totals.total)}</p>
              </div>
              <Button variant="accent" onClick={save} aria-disabled={tried && !canSave} className="px-6">
                Hold date
              </Button>
            </div>
            {tried && blockers.length > 0 && (
              <p role="alert" className="mt-2 border-t border-white/15 pt-2 text-sm text-accent">
                {blockers[0]}
                {blockers.length > 1 && ` (+${blockers.length - 1} more)`}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
