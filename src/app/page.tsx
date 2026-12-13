"use client";

import Link from "next/link";
import { useState } from "react";
import { addDays, differenceInCalendarDays, parseISO } from "date-fns";
import { CalendarCheck, CalendarClock, ChevronRight, MessageCircle, Phone, PhoneCall, Timer } from "lucide-react";
import { BookingSheet } from "@/components/BookingSheet";
import { Card, Empty, ListRow, Pill, PageTitle, SectionTitle, Stat, StatusBadge, sectionLinkClass } from "@/components/ui";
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
      <PageTitle sub={prettyDate(today)}>{greeting()}</PageTitle>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat label="Events today" value={String(todays.length)} />
        <Stat label="Holds expiring" value={String(expiring.length)} tone={expiring.length > 0 ? "alert" : undefined} />
        <Stat label="Calls due" value={String(calls.length)} tone={calls.length > 0 ? "alert" : undefined} />
      </div>

      {role === "owner" && approvals.length > 0 && (
        <>
          <SectionTitle>Needs your approval</SectionTitle>
          <div className="space-y-2">
            {approvals.map((b) => (
              <ListRow
                key={b.id}
                onClick={() => setOpen(b.id)}
                title={b.clientName}
                sub={`${b.quote.discountPct}% discount requested · ${shortDate(b.date)}`}
                right={<Pill tone="warning">Approve?</Pill>}
              />
            ))}
          </div>
        </>
      )}

      <SectionTitle>Today</SectionTitle>
      {todays.length === 0 ? (
        <Empty icon={CalendarCheck}>No events today.</Empty>
      ) : (
        <div className="space-y-2">
          {todays.map((b) => (
            <ListRow
              key={b.id}
              onClick={() => setOpen(b.id)}
              title={`${b.clientName} · ${b.eventType}`}
              sub={`${b.quote.hallName} · ${SLOT_LABEL[b.slot]} · ${b.guests} guests`}
              right={dueFor(b, payments) > 0 ? <Pill tone="brand">{money(dueFor(b, payments))} due</Pill> : undefined}
            />
          ))}
        </div>
      )}

      <SectionTitle>Pencil holds expiring</SectionTitle>
      {expiring.length === 0 ? (
        <Empty icon={Timer}>No holds expiring in the next 2 days.</Empty>
      ) : (
        <div className="space-y-2">
          {expiring.map((b) => {
            const left = differenceInCalendarDays(parseISO(b.pencilExpiresOn!), new Date());
            return (
              <ListRow
                key={b.id}
                onClick={() => setOpen(b.id)}
                title={b.clientName}
                sub={`${shortDate(b.date)} · ${b.quote.hallName} · ${SLOT_LABEL[b.slot]}`}
                right={<Pill tone="danger">{left <= 0 ? "Ends today" : left === 1 ? "Ends tomorrow" : `${left} days left`}</Pill>}
              />
            );
          })}
        </div>
      )}

      <SectionTitle action={<Link href="/enquiries" className={sectionLinkClass}>All enquiries <ChevronRight size={16} aria-hidden /></Link>}>
        Calls to make
      </SectionTitle>
      {calls.length === 0 ? (
        <Empty icon={PhoneCall}>No calls due.</Empty>
      ) : (
        <div className="space-y-2">
          {calls.map((e) => {
            const overdue = e.nextCallOn! < today;
            return (
              <Card key={e.id} className="flex items-center justify-between gap-3 p-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{e.name}</p>
                  <p className="truncate text-sm text-ink-soft">
                    {e.eventType}
                    {e.eventDate && ` · ${shortDate(e.eventDate)}`}
                  </p>
                  {overdue && <p className="text-xs font-semibold text-danger-ink">Overdue since {shortDate(e.nextCallOn!)}</p>}
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <a href={`tel:${e.phone}`} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary hover:bg-primary hover:text-white" aria-label={`Call ${e.name}`}>
                    <Phone size={18} aria-hidden />
                  </a>
                  <a
                    href={waLink(e.phone, `Namaste ${e.name}, `)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-success-soft text-whatsapp hover:bg-whatsapp hover:text-white"
                    aria-label={`WhatsApp ${e.name}`}
                  >
                    <MessageCircle size={18} aria-hidden />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <SectionTitle action={<Link href="/bookings" className={sectionLinkClass}>All bookings <ChevronRight size={16} aria-hidden /></Link>}>
        Next 7 days
      </SectionTitle>
      {upcoming.length === 0 ? (
        <Empty icon={CalendarClock}>Nothing in the next week.</Empty>
      ) : (
        <div className="space-y-2">
          {upcoming.map((b) => (
            <ListRow
              key={b.id}
              onClick={() => setOpen(b.id)}
              title={b.clientName}
              sub={`${shortDate(b.date)} · ${b.quote.hallName} · ${SLOT_LABEL[b.slot]}`}
              right={<StatusBadge status={b.status} />}
            />
          ))}
        </div>
      )}

      {role === "owner" && (
        <>
          <SectionTitle action={<Link href="/dues" className={sectionLinkClass}>Details <ChevronRight size={16} aria-hidden /></Link>}>
            Money
          </SectionTitle>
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

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}
