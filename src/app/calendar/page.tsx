"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { AlertTriangle, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { Chips, IconButton, PageTitle, StatusBadge } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Booking, Slot } from "@/lib/types";
import { cn, findClashes, prettyDate, SLOT_LABEL, ymd } from "@/lib/utils";

const dot: Record<string, string> = {
  pencil: "bg-warning",
  confirmed: "bg-success",
  completed: "bg-line-strong",
};

export default function CalendarPage() {
  const { bookings, halls } = useStore();
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [hallId, setHallId] = useState<string>("all");
  const [selected, setSelected] = useState(() => ymd(new Date()));
  const [open, setOpen] = useState<string | null>(null);
  const today = ymd(new Date());

  const visible = useMemo(
    () =>
      bookings.filter((b) => b.status !== "cancelled" && (hallId === "all" || b.quote.hallId === hallId)),
    [bookings, hallId],
  );

  const byDate = useMemo(() => {
    const map = new Map<string, Booking[]>();
    visible.forEach((b) => map.set(b.date, [...(map.get(b.date) ?? []), b]));
    return map;
  }, [visible]);

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
  });

  const dayHasClash = (date: string) =>
    (byDate.get(date) ?? []).some(
      (b) => b.status !== "completed" && findClashes(bookings, b.quote.hallId, b.date, b.slot, b.id).length > 0,
    );

  const hallsShown = hallId === "all" ? halls : halls.filter((h) => h.id === hallId);
  const hallOptions = ["all", ...halls.map((h) => h.id)];
  const hallName = (id: string) => (id === "all" ? "All halls" : (halls.find((h) => h.id === id)?.name ?? id));

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
      <div>
        <PageTitle>Calendar</PageTitle>
        <div className="mt-3">
          <Chips label="Hall" options={hallOptions} value={hallId} onChange={setHallId} render={hallName} />
        </div>

        <div className="mt-3 rounded-2xl border border-line bg-white p-3">
          <div className="mb-1 flex items-center justify-between">
            <IconButton label="Previous month" icon={ChevronLeft} onClick={() => setMonth((m) => subMonths(m, 1))} />
            <p className="font-serif text-lg font-semibold" aria-live="polite">
              {format(month, "MMMM yyyy")}
            </p>
            <IconButton label="Next month" icon={ChevronRight} onClick={() => setMonth((m) => addMonths(m, 1))} />
          </div>
          <div className="grid grid-cols-7 text-center text-xs font-semibold text-ink-soft" aria-hidden>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span key={d} className="py-1">
                {d}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {days.map((d) => {
              const key = ymd(d);
              const list = byDate.get(key) ?? [];
              const clash = dayHasClash(key);
              const isSel = selected === key;
              const label = [
                format(d, "EEEE d MMMM"),
                key === today && "today",
                list.length ? `${list.length} booking${list.length > 1 ? "s" : ""}` : "free",
                clash && "clash",
              ]
                .filter(Boolean)
                .join(", ");
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  aria-pressed={isSel}
                  aria-label={label}
                  className={cn(
                    "relative flex min-h-11 aspect-square flex-col items-center justify-start rounded-xl pt-1.5 text-sm tabular transition-colors duration-150",
                    !isSameMonth(d, month) && "text-ink-soft/50",
                    isSel ? "bg-primary text-white" : "hover:bg-muted",
                    key === today && !isSel && "font-bold text-primary ring-1 ring-inset ring-primary/40",
                  )}
                >
                  {format(d, "d")}
                  <span className="mt-1 flex gap-0.5" aria-hidden>
                    {list.slice(0, 3).map((b) => (
                      <span key={b.id} className={cn("h-1.5 w-1.5 rounded-full", dot[b.status], isSel && "ring-1 ring-white")} />
                    ))}
                  </span>
                  {clash && (
                    <AlertTriangle
                      size={12}
                      strokeWidth={2.5}
                      aria-hidden
                      className={cn("absolute right-0.5 top-0.5", isSel ? "text-white" : "text-danger")}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
            <Legend swatch={<span className="h-2 w-2 rounded-full bg-success" />} label="Confirmed" />
            <Legend swatch={<span className="h-2 w-2 rounded-full bg-warning" />} label="Pencil" />
            <Legend swatch={<span className="h-2 w-2 rounded-full bg-line-strong" />} label="Done" />
            <Legend swatch={<AlertTriangle size={12} strokeWidth={2.5} className="text-danger" />} label="Clash" />
          </div>
        </div>
      </div>

      <section aria-labelledby="day-title" className="lg:pt-4">
        <h2 id="day-title" className="mb-2 mt-6 font-serif text-lg font-semibold lg:mt-12">
          {prettyDate(selected)}
        </h2>
        <div className="space-y-3">
          {hallsShown.map((h) => (
            <div key={h.id} className="rounded-2xl border border-line bg-white p-3">
              <p className="mb-2 font-semibold">{h.name}</p>
              <div className="space-y-2">
                {(["morning", "evening"] as Slot[]).map((slot) => {
                  const taken = (byDate.get(selected) ?? []).filter(
                    (b) => b.quote.hallId === h.id && (b.slot === slot || b.slot === "fullDay"),
                  );
                  return (
                    <div key={slot} className="flex items-start gap-3 rounded-xl bg-muted/70 p-2">
                      <span className="flex min-h-11 w-16 shrink-0 items-center text-sm font-medium text-ink-soft">{SLOT_LABEL[slot]}</span>
                      <div className="flex flex-1 flex-col gap-1">
                        {taken.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setOpen(b.id)}
                            className="flex min-h-11 items-center justify-between gap-2 rounded-lg px-2 text-left text-sm hover:bg-white"
                          >
                            <span className="truncate">
                              {b.clientName}
                              {b.slot === "fullDay" && <span className="text-ink-soft"> (full day)</span>}
                            </span>
                            <StatusBadge status={b.status} />
                          </button>
                        ))}
                        {taken.length === 0 && selected >= today && (
                          <Link
                            href={`/new?date=${selected}&hall=${h.id}&slot=${slot}`}
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-success-ink hover:bg-white"
                          >
                            <Plus size={16} aria-hidden /> Free — hold this slot
                          </Link>
                        )}
                        {taken.length === 0 && selected < today && (
                          <span className="flex min-h-11 items-center px-2 text-sm text-ink-soft">No booking</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function Legend({ swatch, label }: { swatch: React.ReactNode; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      {swatch} {label}
    </span>
  );
}
