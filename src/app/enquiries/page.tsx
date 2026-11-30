"use client";

import Link from "next/link";
import { useState } from "react";
import { addDays } from "date-fns";
import { Phone, Plus } from "lucide-react";
import { Button, Card, Empty, Field, Input, Select, Sheet, StatusBadge, Textarea } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Enquiry, EnquirySource, EnquiryStatus } from "@/lib/types";
import { cn, shortDate, waLink, ymd } from "@/lib/utils";

const filters: ("open" | EnquiryStatus)[] = ["open", "new", "quoted", "pencil", "booked", "lost"];
const SOURCES: EnquirySource[] = ["call", "walk-in", "whatsapp", "referral", "instagram", "marketplace"];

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
      <div className="mt-3 flex items-center justify-between">
        <h1 className="font-serif text-xl font-semibold">Enquiries</h1>
        <Button onClick={() => setAdding(true)} className="px-3 py-2">
          <Plus size={16} /> Add
        </Button>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium capitalize",
              filter === f ? "border-maroon bg-maroon text-white" : "border-line bg-white text-ink-soft",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {list.map((e) => (
          <Card key={e.id} className="p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-medium">{e.name}</p>
                <p className="text-xs text-ink-soft">
                  {e.eventType}
                  {e.eventDate && ` · ${shortDate(e.eventDate)}`}
                  {e.guests && ` · ${e.guests} guests`} · via {e.source}
                </p>
              </div>
              <StatusBadge status={e.status} />
            </div>
            {e.notes && <p className="mt-2 text-xs text-ink">{e.notes}</p>}
            {e.nextCallOn && e.status !== "lost" && e.status !== "booked" && (
              <p className={cn("mt-2 text-xs", e.nextCallOn <= today ? "font-semibold text-maroon" : "text-ink-soft")}>
                Next call: {e.nextCallOn < today ? `overdue (${shortDate(e.nextCallOn)})` : e.nextCallOn === today ? "today" : shortDate(e.nextCallOn)}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={`tel:${e.phone}`} className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-maroon">
                <Phone size={12} /> Call
              </a>
              <a href={waLink(e.phone, `Namaste ${e.name}, `)} target="_blank" rel="noreferrer" className="rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-[#1f9d55]">
                WhatsApp
              </a>
              {(e.status === "new" || e.status === "quoted") && (
                <Link href={`/new?enquiry=${e.id}`} className="rounded-full bg-maroon px-3 py-1.5 text-xs font-medium text-white">
                  Quote & hold
                </Link>
              )}
              {e.status !== "lost" && e.status !== "booked" && (
                <>
                  <button onClick={() => updateEnquiry(e.id, { nextCallOn: ymd(addDays(new Date(), 2)) })} className="rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-ink-soft">
                    Call in 2 days
                  </button>
                  <button onClick={() => updateEnquiry(e.id, { status: "lost", nextCallOn: undefined })} className="rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-ink-soft">
                    Mark lost
                  </button>
                </>
              )}
            </div>
          </Card>
        ))}
        {list.length === 0 && <Empty>No enquiries here.</Empty>}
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
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));
  const valid = form.name.trim() && form.phone.replace(/\D/g, "").length >= 10;

  return (
    <div className="space-y-3">
      <Field label="Name">
        <Input value={form.name} onChange={(e) => set({ name: e.target.value })} />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Mobile">
          <Input inputMode="tel" value={form.phone} onChange={(e) => set({ phone: e.target.value })} />
        </Field>
        <Field label="Source">
          <Select value={form.source} onChange={(e) => set({ source: e.target.value as EnquirySource })}>
            {SOURCES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Event">
          <Input value={form.eventType} onChange={(e) => set({ eventType: e.target.value })} />
        </Field>
        <Field label="Guests">
          <Input inputMode="numeric" value={form.guests ?? ""} onChange={(e) => set({ guests: Number(e.target.value.replace(/\D/g, "")) || undefined })} />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-2">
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
      <Button
        className="w-full"
        disabled={!valid}
        onClick={() => {
          addEnquiry({ ...form, eventDate: form.eventDate || undefined });
          onDone();
        }}
      >
        Save enquiry
      </Button>
    </div>
  );
}
