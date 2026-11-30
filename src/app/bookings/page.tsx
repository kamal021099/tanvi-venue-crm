"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { Empty, Input, StatusBadge } from "@/components/ui";
import { dueFor } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { cn, money, shortDate, SLOT_LABEL, ymd } from "@/lib/utils";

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
      <h1 className="mt-3 font-serif text-xl font-semibold">Bookings</h1>
      <div className="relative mt-3">
        <Search size={16} className="absolute left-3 top-3 text-ink-soft" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, event" className="pl-9" />
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium",
              tab === t ? "border-maroon bg-maroon text-white" : "border-line bg-white text-ink-soft",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {list.map((b) => {
          const due = dueFor(b, payments);
          return (
            <button
              key={b.id}
              onClick={() => setOpen(b.id)}
              className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-3 text-left hover:border-maroon/30"
            >
              <div className="w-12 shrink-0 rounded-xl bg-cream py-1.5 text-center">
                <p className="text-[10px] font-semibold uppercase text-maroon">{shortDate(b.date).split(" ")[1]}</p>
                <p className="text-lg font-semibold leading-none">{shortDate(b.date).split(" ")[0]}</p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{b.clientName}</p>
                <p className="truncate text-xs text-ink-soft">
                  {b.eventType} · {b.quote.hallName} · {SLOT_LABEL[b.slot]}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <StatusBadge status={b.status} />
                {(b.status === "confirmed" || b.status === "completed") && due > 0 && (
                  <p className="mt-1 text-[11px] font-semibold text-maroon">{money(due)} due</p>
                )}
              </div>
            </button>
          );
        })}
        {list.length === 0 && <Empty>No bookings here.</Empty>}
      </div>

      <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
    </div>
  );
}
