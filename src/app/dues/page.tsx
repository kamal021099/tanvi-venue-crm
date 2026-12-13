"use client";

import { useState } from "react";
import { subDays } from "date-fns";
import { Lock, Wallet } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { Empty, PageTitle, SectionTitle, Stat } from "@/components/ui";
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
      <PageTitle>Advances & dues</PageTitle>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat label="Outstanding" value={money(total)} tone={total > 0 ? "alert" : undefined} />
        {role === "owner" ? (
          <Stat label="Collected, last 30 days" value={money(collected30)} />
        ) : (
          <div className="flex flex-col justify-center rounded-2xl border border-dashed border-line-strong p-3 text-xs text-ink-soft">
            <Lock size={16} className="mb-1" aria-hidden />
            Collections are visible to the owner only.
          </div>
        )}
      </div>

      <SectionTitle>Balance due by event</SectionTitle>
      <div className="space-y-2">
        {withDue.map((b) => {
          const t = quoteTotals(b.quote).total;
          const paid = paidFor(b.id, payments);
          const pct = Math.round((paid / t) * 100);
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setOpen(b.id)}
              className="w-full rounded-2xl border border-line bg-white p-3 text-left transition-colors duration-150 hover:border-primary/30 active:bg-muted"
            >
              <div className="flex justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-medium">{b.clientName}</p>
                  <p className="text-sm text-ink-soft">
                    {shortDate(b.date)} · {b.quote.hallName}
                    {b.date < today && " · event done"}
                  </p>
                </div>
                <p className="tabular shrink-0 font-semibold text-primary">{money(dueFor(b, payments))}</p>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div className="h-full rounded-full bg-success" style={{ width: `${pct}%` }} />
              </div>
              <p className="tabular mt-1 text-xs text-ink-soft">
                {money(paid)} of {money(t)} paid ({pct}%)
              </p>
            </button>
          );
        })}
        {withDue.length === 0 && <Empty icon={Wallet}>No pending dues.</Empty>}
      </div>

      {role === "owner" && (
        <>
          <SectionTitle>Recent payments</SectionTitle>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {recent.map((p) => {
              const b = bookings.find((x) => x.id === p.bookingId);
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => b && setOpen(b.id)}
                    disabled={!b}
                    className="flex min-h-14 w-full items-center justify-between gap-3 p-3 text-left hover:bg-muted/60"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium">{b?.clientName ?? "Deleted booking"}</p>
                      <p className="truncate text-xs text-ink-soft">
                        {p.receiptNo} · {p.mode.toUpperCase()} · {shortDate(p.date)} · by {p.receivedBy}
                      </p>
                    </div>
                    <span className="tabular shrink-0 font-semibold">{money(p.amount)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
    </div>
  );
}
