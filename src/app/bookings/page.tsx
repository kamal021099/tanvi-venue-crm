"use client";

import { useState } from "react";
import { ListChecks, Search } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { Chips, Empty, Input, ListRow, PageTitle, Pill, StatusBadge } from "@/components/ui";
import { dueFor } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { money, shortDate, SLOT_LABEL, ymd } from "@/lib/utils";

const tabs = ["Upcoming", "Pencil", "Past", "Cancelled"] as const;

export default function BookingsPage() {
  const { bookings, payments } = useStore();
  const [tab, setTab] = useState<(typeof tabs)[number]>("Upcoming");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const today = ymd(new Date());

  const list = bookings
    .filter((b) => {
      if (tab === "Upcoming") return (b.status === "confirmed" || b.status === "pencil") && b.date >= today;
      if (tab === "Pencil") return b.status === "pencil";
      if (tab === "Past") return b.status === "completed" || (b.status === "confirmed" && b.date < today);
      return b.status === "cancelled";
    })
    .filter((b) => !q || `${b.clientName} ${b.phone} ${b.eventType}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (tab === "Past" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  return (
    <div>
      <PageTitle>Bookings</PageTitle>
      <div className="relative mt-3">
        <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden />
        <Input
          type="search"
          aria-label="Search bookings"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search name, phone, event"
          className="pl-10"
        />
      </div>
      <div className="mt-3">
        <Chips label="Show" options={tabs} value={tab} onChange={setTab} />
      </div>

      <p className="sr-only" aria-live="polite">
        {list.length} {list.length === 1 ? "booking" : "bookings"}
      </p>
      <div className="mt-3 space-y-2">
        {list.map((b) => {
          const due = dueFor(b, payments);
          const [day, mon] = shortDate(b.date).split(" ");
          return (
            <ListRow
              key={b.id}
              onClick={() => setOpen(b.id)}
              lead={
                <span className="flex w-12 shrink-0 flex-col items-center rounded-xl bg-muted py-1.5" aria-hidden>
                  <span className="text-xs font-semibold uppercase text-primary">{mon}</span>
                  <span className="tabular text-lg font-semibold leading-none">{day}</span>
                </span>
              }
              title={b.clientName}
              sub={
                <>
                  <span className="sr-only">{shortDate(b.date)} · </span>
                  {b.eventType} · {b.quote.hallName} · {SLOT_LABEL[b.slot]}
                </>
              }
              right={
                <span className="flex flex-col items-end gap-1">
                  <StatusBadge status={b.status} />
                  {(b.status === "confirmed" || b.status === "completed") && due > 0 && <Pill tone="brand">{money(due)} due</Pill>}
                </span>
              }
            />
          );
        })}
        {list.length === 0 && <Empty icon={ListChecks}>{q ? `No bookings match “${q}”.` : "No bookings here."}</Empty>}
      </div>

      <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
    </div>
  );
}
