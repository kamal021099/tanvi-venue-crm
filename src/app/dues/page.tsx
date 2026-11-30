"use client";

import { useState } from "react";
import { subDays } from "date-fns";
import { BookingSheet } from "@/components/BookingSheet";
import { Card, Empty, SectionTitle } from "@/components/ui";
import { dueFor, paidFor, quoteTotals } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { money, shortDate, ymd } from "@/lib/utils";

export default function DuesPage() {
  const { bookings, payments, role } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const today = ymd(new Date());

  const withDue = bookings
    .filter((b) => (b.status === "confirmed" || b.status === "completed") && dueFor(b, payments) > 0)
    .sort((a, b) => a.date.localeCompare(b.date));
  const total = withDue.reduce((s, b) => s + dueFor(b, payments), 0);
  const recent = [...payments].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15);
  const collected30 = payments
    .filter((p) => p.date >= ymd(subDays(new Date(), 30)))
    .reduce((s, p) => s + p.amount, 0);

  return (
    <div>
      <h1 className="mt-3 font-serif text-xl font-semibold">Advances & dues</h1>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Card className="p-3">
          <p className="text-xl font-semibold text-maroon">{money(total)}</p>
          <p className="text-[11px] text-ink-soft">Outstanding</p>
        </Card>
        <Card className="p-3">
          <p className="text-xl font-semibold">{role === "owner" ? money(collected30) : "—"}</p>
          <p className="text-[11px] text-ink-soft">Collected, last 30 days{role !== "owner" && " (owner only)"}</p>
        </Card>
      </div>

      <SectionTitle>Balance due by event</SectionTitle>
      <div className="space-y-2">
        {withDue.map((b) => {
          const t = quoteTotals(b.quote).total;
          const paid = paidFor(b.id, payments);
          const pct = Math.round((paid / t) * 100);
          return (
            <button key={b.id} onClick={() => setOpen(b.id)} className="w-full rounded-2xl border border-line bg-white p-3 text-left">
              <div className="flex justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-medium">{b.clientName}</p>
                  <p className="text-xs text-ink-soft">
                    {shortDate(b.date)} · {b.quote.hallName}
                    {b.date < today && " · event done"}
                  </p>
                </div>
                <p className="shrink-0 font-semibold text-maroon">{money(dueFor(b, payments))}</p>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream">
                <div className="h-full rounded-full bg-emerald-600" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-1 text-[11px] text-ink-soft">
                {money(paid)} of {money(t)} paid ({pct}%)
              </p>
            </button>
          );
        })}
        {withDue.length === 0 && <Empty>No pending dues.</Empty>}
      </div>

      {role === "owner" && (
        <>
          <SectionTitle>Recent payments</SectionTitle>
          <div className="divide-y divide-line rounded-2xl border border-line bg-white">
            {recent.map((p) => {
              const b = bookings.find((x) => x.id === p.bookingId);
              return (
                <button key={p.id} onClick={() => b && setOpen(b.id)} className="flex w-full justify-between gap-2 p-3 text-left text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{b?.clientName ?? "—"}</p>
                    <p className="text-xs text-ink-soft">
                      {p.receiptNo} · {p.mode.toUpperCase()} · {shortDate(p.date)} · by {p.receivedBy}
                    </p>
                  </div>
                  <span className="shrink-0 font-medium">{money(p.amount)}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
    </div>
  );
}
