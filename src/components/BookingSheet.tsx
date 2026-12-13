"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Printer, Send, XCircle } from "lucide-react";
import { quoteMessage, receiptMessage } from "@/lib/messages";
import { dueFor, paidFor, quoteTotals } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import type { Booking, PaymentMode } from "@/lib/types";
import { findClashes, money, prettyDate, shortDate, SLOT_LABEL, waLink, ymd } from "@/lib/utils";
import { usePrint } from "./PrintArea";
import { Button, Field, IconButton, Input, LinkButton, Notice, Select, Sheet, StatusBadge } from "./ui";

export function BookingSheet({ bookingId, onClose }: { bookingId: string | null; onClose: () => void }) {
  const booking = useStore((s) => s.bookings.find((b) => b.id === bookingId));
  return (
    <Sheet open={!!booking} onClose={onClose} title={booking ? booking.clientName : ""}>
      {booking && <BookingDetail key={booking.id} booking={booking} />}
    </Sheet>
  );
}

function BookingDetail({ booking: b }: { booking: Booking }) {
  const { venue, settings, payments, bookings, role, updateBooking, extendPencil, addPayment, decideDiscount } =
    useStore();
  const print = usePrint((s) => s.print);
  const [payOpen, setPayOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState<PaymentMode>("upi");
  const [lastReceipt, setLastReceipt] = useState<string | null>(null);

  const t = quoteTotals(b.quote);
  const paid = paidFor(b.id, payments);
  const due = dueFor(b, payments);
  const myPayments = payments.filter((p) => p.bookingId === b.id);
  const clashes = findClashes(bookings, b.quote.hallId, b.date, b.slot, b.id);
  const confirmedClash = clashes.some((c) => c.status === "confirmed");
  const isOwner = role === "owner";
  const approvalPending = b.discountApproval === "pending";
  const active = b.status === "pencil" || b.status === "confirmed";

  function savePayment() {
    const value = Number(amount);
    if (!value) return;
    const p = addPayment({ bookingId: b.id, amount: value, mode, date: ymd(new Date()) });
    if (b.status === "pencil") updateBooking(b.id, { status: "confirmed", pencilExpiresOn: undefined });
    setLastReceipt(p.id);
    setAmount("");
    setPayOpen(false);
  }

  const receiptFor = (paymentId: string) => {
    const p = useStore.getState().payments.find((x) => x.id === paymentId)!;
    const after = dueFor(b, useStore.getState().payments);
    return waLink(b.phone, receiptMessage(b, p, after, venue, settings));
  };

  return (
    <div className="space-y-4 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={b.status} />
        <span className="text-ink-soft">
          {b.eventType} · {b.guests} guests
        </span>
      </div>

      <div className="rounded-2xl border border-line bg-white p-4">
        <p className="font-medium">{prettyDate(b.date)}</p>
        <p className="text-ink-soft">
          {b.quote.hallName} · {SLOT_LABEL[b.slot]}
        </p>
        <p className="mt-1 text-ink-soft">{b.phone}</p>
        {b.status === "pencil" && b.pencilExpiresOn && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-2.5 py-1 text-xs font-semibold text-warning-ink">
            <Clock size={14} aria-hidden /> Held until {prettyDate(b.pencilExpiresOn)}
          </p>
        )}
      </div>

      {active && clashes.length > 0 && (
        <Notice tone="danger">
          Same hall and slot also held by {clashes.map((c) => `${c.clientName} (${c.status})`).join(", ")}.
          {b.status === "pencil" && confirmedClash && " This date is already confirmed for someone else."}
        </Notice>
      )}

      {approvalPending && (
        <Notice tone="warning">
          <p className="font-medium">
            Discount {b.quote.discountPct}% needs owner approval (staff limit {settings.staffDiscountCapPct}%)
          </p>
          {isOwner ? (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button onClick={() => decideDiscount(b.id, true)}>
                <CheckCircle2 size={18} aria-hidden /> Approve
              </Button>
              <Button variant="danger" onClick={() => decideDiscount(b.id, false)}>
                <XCircle size={18} aria-hidden /> Reduce to {settings.staffDiscountCapPct}%
              </Button>
            </div>
          ) : (
            <p className="mt-1">Waiting for the owner. Switch to Owner view to try it.</p>
          )}
        </Notice>
      )}

      <div className="tabular rounded-2xl border border-line bg-white p-4">
        <Line label="Hall" value={money(t.hall)} />
        {b.quote.packageName && (
          <Line
            label={`${b.quote.packageName} · ${b.quote.plates} × ${money(b.quote.pricePerPlate)}`}
            value={money(t.catering)}
          />
        )}
        {b.quote.extras.map((e) => (
          <Line key={e.id} label={e.name} value={money(e.price)} />
        ))}
        {t.discount > 0 && <Line label={`Discount ${b.quote.discountPct}%`} value={`−${money(t.discount)}`} />}
        {t.gst > 0 && <Line label={`GST ${b.quote.gstRatePct}%`} value={money(t.gst)} />}
        <div className="mt-2 flex justify-between border-t border-line pt-2 text-base font-semibold">
          <span>Total</span>
          <span>{money(t.total)}</span>
        </div>
        <Line label="Paid" value={money(paid)} />
        <div className="flex justify-between py-0.5 text-base font-semibold text-primary">
          <span>Balance due</span>
          <span>{money(due)}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <LinkButton variant="whatsapp" href={waLink(b.phone, quoteMessage(b, venue))} target="_blank" rel="noreferrer">
          <Send size={18} aria-hidden /> Send quote
        </LinkButton>
        <Button variant="secondary" onClick={() => print({ kind: "quote", bookingId: b.id })}>
          <Printer size={18} aria-hidden /> Quote PDF
        </Button>
      </div>

      {lastReceipt && (
        <Notice tone="success" live>
          <p className="font-medium">Payment saved{b.status === "confirmed" ? " — booking confirmed" : ""}.</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <LinkButton variant="whatsapp" href={receiptFor(lastReceipt)} target="_blank" rel="noreferrer">
              <Send size={18} aria-hidden /> Send receipt
            </LinkButton>
            <Button variant="secondary" onClick={() => print({ kind: "receipt", paymentId: lastReceipt })}>
              <Printer size={18} aria-hidden /> Receipt PDF
            </Button>
          </div>
        </Notice>
      )}

      {active && !payOpen && (
        <Button className="w-full" onClick={() => setPayOpen(true)} disabled={approvalPending}>
          {b.status === "pencil" ? "Take advance & confirm" : "Record payment"}
        </Button>
      )}
      {approvalPending && active && (
        <p className="-mt-2 text-center text-xs text-ink-soft">Payment unlocks after the discount is decided.</p>
      )}
      {b.status === "pencil" && confirmedClash && payOpen && (
        <Notice tone="danger" live>
          Confirming will double-book this slot.
        </Notice>
      )}

      {payOpen && (
        <div className="space-y-3 rounded-2xl border border-line bg-white p-4">
          <div className="grid grid-cols-2 gap-2">
            <Field label="Amount (₹)">
              <Input autoFocus inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} placeholder={String(Math.round(due * 0.3))} />
            </Field>
            <Field label="Mode">
              <Select value={mode} onChange={(e) => setMode(e.target.value as PaymentMode)}>
                <option value="upi">UPI</option>
                <option value="cash">Cash</option>
                <option value="bank">Bank transfer</option>
                <option value="cheque">Cheque</option>
              </Select>
            </Field>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="flex-1" onClick={() => setPayOpen(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={savePayment} disabled={!Number(amount)}>
              Save
            </Button>
          </div>
        </div>
      )}

      {b.status === "pencil" && (
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => extendPencil(b.id, 3)}>
            Extend hold 3 days
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              if (confirm(`Release ${b.clientName}'s hold on ${prettyDate(b.date)}?`)) updateBooking(b.id, { status: "cancelled" });
            }}
          >
            Release date
          </Button>
        </div>
      )}
      {b.status === "confirmed" && (
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => updateBooking(b.id, { status: "completed" })} disabled={b.date > ymd(new Date())}>
            Mark completed
          </Button>
          {isOwner && (
            <Button
              variant="danger"
              onClick={() => {
                if (confirm(`Cancel ${b.clientName}'s confirmed booking on ${prettyDate(b.date)}? This can't be undone.`))
                  updateBooking(b.id, { status: "cancelled" });
              }}
            >
              Cancel booking
            </Button>
          )}
        </div>
      )}

      {myPayments.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-soft">Payments</p>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
            {myPayments.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="tabular font-medium">{money(p.amount)}</p>
                  <p className="text-xs text-ink-soft">
                    {p.receiptNo} · {p.mode.toUpperCase()} · {shortDate(p.date)} · by {p.receivedBy}
                  </p>
                </div>
                <div className="flex shrink-0">
                  <a
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-whatsapp hover:bg-success-soft"
                    href={receiptFor(p.id)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Send receipt ${p.receiptNo} on WhatsApp`}
                    title="Send receipt on WhatsApp"
                  >
                    <Send size={18} aria-hidden />
                  </a>
                  <IconButton label={`Print receipt ${p.receiptNo}`} icon={Printer} size={18} onClick={() => print({ kind: "receipt", paymentId: p.id })} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {b.notes && <p className="text-xs text-ink-soft">Note: {b.notes}</p>}
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 py-0.5">
      <span className="text-ink-soft">{label}</span>
      <span className="shrink-0">{value}</span>
    </div>
  );
}
