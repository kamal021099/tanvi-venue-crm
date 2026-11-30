"use client";

import Link from "next/link";
import { useState } from "react";
import { addDays, differenceInCalendarDays, parseISO } from "date-fns";
import { ChevronRight, Phone } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { Card, Empty, SectionTitle, StatusBadge } from "@/components/ui";
import { dueFor } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { money, prettyDate, shortDate, SLOT_LABEL, waLink, ymd } from "@/lib/utils";

export default function HomePage() {
  const { bookings, payments, enquiries, role } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const today = ymd(new Date());
  const week = ymd(addDays(new Date(), 7));

  const todays = bookings.filter((b) => b.date === today && b.status === "confirmed");
  const upcoming = bookings
    .filter((b) => b.date > today && b.date <= week && (b.status === "confirmed" || b.status === "pencil"))
    .sort((a, b) => a.date.localeCompare(b.date));
  const expiring = bookings
    .filter((b) => b.status === "pencil" && b.pencilExpiresOn && b.pencilExpiresOn <= ymd(addDays(new Date(), 2)))
    .sort((a, b) => (a.pencilExpiresOn ?? "").localeCompare(b.pencilExpiresOn ?? ""));
  const approvals = bookings.filter((b) => b.discountApproval === "pending" && b.status !== "cancelled");
  const calls = enquiries.filter(
    (e) => e.nextCallOn && e.nextCallOn <= today && e.status !== "lost" && e.status !== "booked",
  );
  const outstanding = bookings
    .filter((b) => b.status === "confirmed" || b.status === "completed")
    .reduce((s, b) => s + dueFor(b, payments), 0);
  const dueThisWeek = bookings
    .filter((b) => b.status === "confirmed" && b.date >= today && b.date <= week)
    .reduce((s, b) => s + dueFor(b, payments), 0);

  return (
    <div>
      <p className="mt-3 text-sm text-ink-soft">{prettyDate(today)}</p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <Stat label="Events today" value={String(todays.length)} />
        <Stat label="Holds expiring" value={String(expiring.length)} warn={expiring.length > 0} />
        <Stat label="Calls due" value={String(calls.length)} warn={calls.length > 0} />
      </div>

      {role === "owner" && approvals.length > 0 && (
        <>
          <SectionTitle>Needs your approval</SectionTitle>
          <div className="space-y-2">
            {approvals.map((b) => (
              <Row key={b.id} onClick={() => setOpen(b.id)} title={b.clientName} sub={`${b.quote.discountPct}% discount requested · ${shortDate(b.date)}`} right={<StatusBadge status="pencil" />} />
            ))}
          </div>
        </>
      )}

      <SectionTitle>Today</SectionTitle>
      {todays.length === 0 ? (
        <Empty>No events today.</Empty>
      ) : (
        <div className="space-y-2">
          {todays.map((b) => (
            <Row key={b.id} onClick={() => setOpen(b.id)} title={`${b.clientName} · ${b.eventType}`} sub={`${b.quote.hallName} · ${SLOT_LABEL[b.slot]} · ${b.guests} guests`} right={<span className="text-xs font-semibold text-maroon">{money(dueFor(b, payments))} due</span>} />
          ))}
        </div>
      )}

      <SectionTitle>Pencil holds expiring</SectionTitle>
      {expiring.length === 0 ? (
        <Empty>No holds expiring in the next 2 days.</Empty>
      ) : (
        <div className="space-y-2">
          {expiring.map((b) => {
            const left = differenceInCalendarDays(parseISO(b.pencilExpiresOn!), new Date());
            return (
              <Row key={b.id} onClick={() => setOpen(b.id)} title={b.clientName} sub={`${shortDate(b.date)} · ${b.quote.hallName} · ${SLOT_LABEL[b.slot]}`} right={<span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-800">{left <= 0 ? "Today" : left === 1 ? "Tomorrow" : `${left} days`}</span>} />
            );
          })}
        </div>
      )}

      <SectionTitle action={<Link href="/enquiries" className="text-xs text-maroon">All</Link>}>Calls to make</SectionTitle>
      {calls.length === 0 ? (
        <Empty>No calls due.</Empty>
      ) : (
        <div className="space-y-2">
          {calls.map((e) => (
            <Card key={e.id} className="flex items-center justify-between gap-3 p-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{e.name}</p>
                <p className="truncate text-xs text-ink-soft">
                  {e.eventType}
                  {e.eventDate && ` · ${shortDate(e.eventDate)}`}
                  {e.nextCallOn! < today && " · overdue"}
                </p>
              </div>
              <div className="flex gap-1">
                <a href={`tel:${e.phone}`} className="rounded-full bg-cream p-2 text-maroon" aria-label="Call">
                  <Phone size={16} />
                </a>
                <a href={waLink(e.phone, `Namaste ${e.name}, `)} target="_blank" rel="noreferrer" className="rounded-full bg-cream px-3 py-2 text-xs font-semibold text-[#1f9d55]">
                  WA
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}

      <SectionTitle action={<Link href="/bookings" className="text-xs text-maroon">All</Link>}>Next 7 days</SectionTitle>
      <div className="space-y-2">
        {upcoming.map((b) => (
          <Row key={b.id} onClick={() => setOpen(b.id)} title={b.clientName} sub={`${shortDate(b.date)} · ${b.quote.hallName} · ${SLOT_LABEL[b.slot]}`} right={<StatusBadge status={b.status} />} />
        ))}
        {upcoming.length === 0 && <Empty>Nothing in the next week.</Empty>}
      </div>

      {role === "owner" && (
        <>
          <SectionTitle action={<Link href="/dues" className="text-xs text-maroon">Details</Link>}>Money</SectionTitle>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Due this week" value={money(dueThisWeek)} />
            <Stat label="Total outstanding" value={money(outstanding)} />
          </div>
        </>
      )}

      <BookingSheet bookingId={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function Stat({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <Card className="p-3">
      <p className={`text-xl font-semibold ${warn ? "text-maroon" : ""}`}>{value}</p>
      <p className="text-[11px] text-ink-soft">{label}</p>
    </Card>
  );
}

function Row({ title, sub, right, onClick }: { title: string; sub: string; right?: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex w-full items-center justify-between gap-3 rounded-2xl border border-line bg-white p-3 text-left hover:border-maroon/30">
      <div className="min-w-0">
        <p className="truncate font-medium">{title}</p>
        <p className="truncate text-xs text-ink-soft">{sub}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {right}
        <ChevronRight size={16} className="text-ink-soft" />
      </div>
    </button>
  );
}
