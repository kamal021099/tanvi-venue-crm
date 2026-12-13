"use client";

import Link from "next/link";
import { useState } from "react";
import { addDays } from "date-fns";
import { CalendarClock, Inbox, MessageCircle, Phone, Plus, XCircle } from "lucide-react";
import { Button, buttonClass, Card, Chips, Empty, Field, Input, PageTitle, Select, Sheet, StatusBadge, Textarea } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Enquiry, EnquirySource, EnquiryStatus } from "@/lib/types";
import { cn, shortDate, waLink, ymd } from "@/lib/utils";

const filters: ("open" | EnquiryStatus)[] = ["open", "new", "quoted", "pencil", "booked", "lost"];
const SOURCES: EnquirySource[] = ["call", "walk-in", "whatsapp", "referral", "instagram", "marketplace"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function EnquiriesPage() {
  const { enquiries, updateEnquiry } = useStore();
  const [filter, setFilter] = useState<(typeof filters)[number]>("open");
  const [adding, setAdding] = useState(false);
  const today = ymd(new Date());

  const list = enquiries
    .filter((e) => (filter === "open" ? e.status !== "lost" && e.status !== "booked" : e.status === filter))
    .sort((a, b) => (a.nextCallOn ?? "9999").localeCompare(b.nextCallOn ?? "9999"));

  return (
    <div>
      <PageTitle
        action={
          <Button onClick={() => setAdding(true)} size="sm">
            <Plus size={18} aria-hidden /> Add enquiry
          </Button>
        }
      >
        Enquiries
      </PageTitle>
      <div className="mt-3">
        <Chips label="Show" options={filters} value={filter} onChange={setFilter} render={cap} />
      </div>

      <div className="mt-3 space-y-2">
        {list.map((e) => {
          const openLead = e.status !== "lost" && e.status !== "booked";
          return (
            <Card key={e.id} className="p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-medium">{e.name}</p>
                  <p className="text-sm text-ink-soft">
                    {e.eventType}
                    {e.eventDate && ` · ${shortDate(e.eventDate)}`}
                    {e.guests && ` · ${e.guests} guests`} · via {e.source}
                  </p>
                </div>
                <StatusBadge status={e.status} />
              </div>
              {e.notes && <p className="mt-2 text-sm text-ink">{e.notes}</p>}
              {e.nextCallOn && openLead && (
                <p
                  className={cn(
                    "mt-2 inline-flex items-center gap-1.5 text-sm",
                    e.nextCallOn <= today ? "font-semibold text-danger-ink" : "text-ink-soft",
                  )}
                >
                  <CalendarClock size={16} aria-hidden />
                  Next call:{" "}
                  {e.nextCallOn < today ? `overdue (${shortDate(e.nextCallOn)})` : e.nextCallOn === today ? "today" : shortDate(e.nextCallOn)}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={`tel:${e.phone}`} className={cn(buttonClass("secondary", "sm"), "rounded-full")} aria-label={`Call ${e.name}`}>
                  <Phone size={16} aria-hidden /> Call
                </a>
                <a
                  href={waLink(e.phone, `Namaste ${e.name}, `)}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonClass("secondary", "sm"), "rounded-full text-whatsapp")}
                  aria-label={`WhatsApp ${e.name}`}
                >
                  <MessageCircle size={16} aria-hidden /> WhatsApp
                </a>
                {(e.status === "new" || e.status === "quoted") && (
                  <Link href={`/new?enquiry=${e.id}`} className={cn(buttonClass("primary", "sm"), "rounded-full")}>
                    Quote & hold
                  </Link>
                )}
                {openLead && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="rounded-full"
                      onClick={() => updateEnquiry(e.id, { nextCallOn: ymd(addDays(new Date(), 2)) })}
                    >
                      Call in 2 days
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="rounded-full"
                      onClick={() => {
                        if (confirm(`Mark ${e.name} as lost?`)) updateEnquiry(e.id, { status: "lost", nextCallOn: undefined });
                      }}
                    >
                      <XCircle size={16} aria-hidden /> Mark lost
                    </Button>
                  </>
                )}
              </div>
            </Card>
          );
        })}
        {list.length === 0 && <Empty icon={Inbox}>No enquiries here.</Empty>}
      </div>

      <Sheet open={adding} onClose={() => setAdding(false)} title="New enquiry">
        <AddEnquiry onDone={() => setAdding(false)} />
      </Sheet>
    </div>
  );
}

function AddEnquiry({ onDone }: { onDone: () => void }) {
  const addEnquiry = useStore((s) => s.addEnquiry);
  const [form, setForm] = useState<Omit<Enquiry, "id" | "createdAt">>({
    name: "",
    phone: "",
    eventType: "Wedding",
    eventDate: "",
    guests: undefined,
    source: "call",
    status: "new",
    nextCallOn: ymd(addDays(new Date(), 1)),
    notes: "",
  });
  const [tried, setTried] = useState(false);
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));
  const nameError = !form.name.trim() ? "Enter the client's name." : null;
  const phoneError = form.phone.replace(/\D/g, "").length < 10 ? "Enter a 10-digit mobile number." : null;

  return (
    <form
      className="space-y-3"
      noValidate
      onSubmit={(ev) => {
        ev.preventDefault();
        setTried(true);
        if (nameError || phoneError) return;
        addEnquiry({ ...form, eventDate: form.eventDate || undefined });
        onDone();
      }}
    >
      <Field label="Name" error={tried && nameError}>
        <Input autoComplete="name" value={form.name} onChange={(e) => set({ name: e.target.value })} aria-invalid={tried && !!nameError} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Mobile" error={tried && phoneError}>
          <Input type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => set({ phone: e.target.value })} aria-invalid={tried && !!phoneError} />
        </Field>
        <Field label="Source">
          <Select value={form.source} onChange={(e) => set({ source: e.target.value as EnquirySource })}>
            {SOURCES.map((s) => (
              <option key={s} value={s}>
                {cap(s)}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Event">
          <Input value={form.eventType} onChange={(e) => set({ eventType: e.target.value })} />
        </Field>
        <Field label="Guests">
          <Input inputMode="numeric" value={form.guests ?? ""} onChange={(e) => set({ guests: Number(e.target.value.replace(/\D/g, "")) || undefined })} />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Event date">
          <Input type="date" value={form.eventDate} onChange={(e) => set({ eventDate: e.target.value })} />
        </Field>
        <Field label="Call back on">
          <Input type="date" value={form.nextCallOn} onChange={(e) => set({ nextCallOn: e.target.value })} />
        </Field>
      </div>
      <Field label="Notes">
        <Textarea rows={2} value={form.notes} onChange={(e) => set({ notes: e.target.value })} />
      </Field>
      <Button type="submit" className="w-full">
        Save enquiry
      </Button>
    </form>
  );
}
