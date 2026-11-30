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
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { StatusBadge } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Booking, Slot } from "@/lib/types";
import { cn, findClashes, prettyDate, SLOT_LABEL, ymd } from "@/lib/utils";

const dot: Record<string, string> = {
  pencil: "bg-amber-500",
  confirmed: "bg-emerald-600",
  completed: "bg-slate-400",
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

  return (
    <div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {[{ id: "all", name: "All halls" }, ...halls].map((h) => (
          <button
            key={h.id}
            onClick={() => setHallId(h.id)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium",
              hallId === h.id ? "border-maroon bg-maroon text-white" : "border-line bg-white text-ink-soft",
            )}
          >
            {h.name}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-2xl border border-line bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <button onClick={() => setMonth((m) => subMonths(m, 1))} className="rounded-full p-1.5 hover:bg-cream" aria-label="Previous month">
            <ChevronLeft size={18} />
          </button>
          <p className="font-serif font-semibold">{format(month, "MMMM yyyy")}</p>
          <button onClick={() => setMonth((m) => addMonths(m, 1))} className="rounded-full p-1.5 hover:bg-cream" aria-label="Next month">
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="grid grid-cols-7 text-center text-[10px] font-semibold uppercase text-ink-soft">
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
            return (
              <button
                key={key}
                onClick={() => setSelected(key)}
                className={cn(
                  "relative flex aspect-square flex-col items-center justify-start rounded-lg pt-1 text-sm",
                  !isSameMonth(d, month) && "opacity-30",
                  selected === key ? "bg-maroon text-white" : "hover:bg-cream",
                  key === today && selected !== key && "font-bold text-maroon",
                )}
              >
                {format(d, "d")}
                <span className="mt-0.5 flex gap-0.5">
                  {list.slice(0, 3).map((b) => (
                    <span key={b.id} className={cn("h-1.5 w-1.5 rounded-full", dot[b.status], selected === key && "ring-1 ring-white")} />
                  ))}
                </span>
                {clash && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-red-600" />}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-ink-soft">
          <Legend color="bg-emerald-600" label="Confirmed" />
          <Legend color="bg-amber-500" label="Pencil" />
          <Legend color="bg-slate-400" label="Done" />
          <Legend color="bg-red-600" label="Clash" />
        </div>
      </div>

      <h2 className="mb-2 mt-5 font-serif font-semibold">{prettyDate(selected)}</h2>
      <div className="space-y-3">
        {hallsShown.map((h) => (
          <div key={h.id} className="rounded-2xl border border-line bg-white p-3">
            <p className="mb-2 text-sm font-semibold">{h.name}</p>
            <div className="space-y-2">
              {(["morning", "evening"] as Slot[]).map((slot) => {
                const taken = (byDate.get(selected) ?? []).filter(
                  (b) => b.quote.hallId === h.id && (b.slot === slot || b.slot === "fullDay"),
                );
                return (
                  <div key={slot} className="flex items-start justify-between gap-2 rounded-xl bg-cream p-2.5">
                    <span className="w-16 shrink-0 text-xs font-medium text-ink-soft">{SLOT_LABEL[slot]}</span>
                    <div className="flex flex-1 flex-col gap-1.5">
                      {taken.map((b) => (
                        <button key={b.id} onClick={() => setOpen(b.id)} className="flex items-center justify-between gap-2 text-left text-sm">
                          <span className="truncate">
                            {b.clientName}
                            {b.slot === "fullDay" && <span className="text-xs text-ink-soft"> (full day)</span>}
                          </span>
                          <StatusBadge status={b.status} />
                        </button>
                      ))}
                      {taken.length === 0 && selected >= today && (
                        <Link
                          href={`/new?date=${selected}&hall=${h.id}&slot=${slot}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700"
                        >
                          <Plus size={14} /> Free — hold this slot
                        </Link>
                      )}
                      {taken.length === 0 && selected < today && <span className="text-sm text-ink-soft">—</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className={cn("h-2 w-2 rounded-full", color)} /> {label}
    </span>
  );
}
