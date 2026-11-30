"use client";

import { create } from "zustand";
import { paidFor, quoteTotals } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { money, prettyDate, SLOT_LABEL } from "@/lib/utils";

type Doc = { kind: "quote"; bookingId: string } | { kind: "receipt"; paymentId: string };

export const usePrint = create<{ doc: Doc | null; print: (d: Doc) => void }>()((set) => ({
  doc: null,
  print: (doc) => {
    set({ doc });
    setTimeout(() => {
      window.print();
      set({ doc: null });
    }, 50);
  },
}));

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between border-b border-gray-200 py-1.5 ${bold ? "font-bold" : ""}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

export default function PrintArea() {
  const doc = usePrint((s) => s.doc);
  const { venue, bookings, payments, settings } = useStore();
  if (!doc) return null;

  const payment = doc.kind === "receipt" ? payments.find((p) => p.id === doc.paymentId) : undefined;
  const booking = bookings.find((b) => b.id === (doc.kind === "quote" ? doc.bookingId : payment?.bookingId));
  if (!booking) return null;
  const t = quoteTotals(booking.quote);

  return (
    <div className="hidden p-10 text-[13px] text-black print:block">
      <div className="mb-6 border-b-2 border-black pb-3">
        <h1 className="font-serif text-2xl font-bold">{venue.name}</h1>
        <p>{venue.address}</p>
        <p>
          Phone {venue.phone}
          {booking.quote.gstOn && ` · GSTIN ${venue.gstin}`}
        </p>
      </div>

      <h2 className="mb-3 text-lg font-bold">
        {doc.kind === "quote" ? "Quotation" : `Payment receipt ${payment?.receiptNo}`}
      </h2>
      <p>
        <b>Client:</b> {booking.clientName} ({booking.phone})
      </p>
      <p>
        <b>Event:</b> {booking.eventType} — {prettyDate(booking.date)}, {SLOT_LABEL[booking.slot]}, {booking.quote.hallName}
      </p>

      {doc.kind === "quote" ? (
        <div className="mt-5">
          <Row label={`Hall (${SLOT_LABEL[booking.slot]})`} value={money(t.hall)} />
          {booking.quote.packageName && (
            <Row
              label={`Catering — ${booking.quote.packageName}, ${booking.quote.plates} × ${money(booking.quote.pricePerPlate)}`}
              value={money(t.catering)}
            />
          )}
          {booking.quote.extras.map((e) => (
            <Row key={e.id} label={e.name} value={money(e.price)} />
          ))}
          {t.discount > 0 && <Row label={`Discount ${booking.quote.discountPct}%`} value={`−${money(t.discount)}`} />}
          {t.gst > 0 && <Row label={`GST ${booking.quote.gstRatePct}%`} value={money(t.gst)} />}
          <Row label="Total" value={money(t.total)} bold />
          {booking.status === "pencil" && booking.pencilExpiresOn && (
            <p className="mt-4">Date held until {prettyDate(booking.pencilExpiresOn)}. An advance confirms the booking.</p>
          )}
        </div>
      ) : (
        payment && (
          <div className="mt-5">
            <Row label="Amount received" value={money(payment.amount)} bold />
            <Row label="Mode" value={payment.mode.toUpperCase()} />
            <Row label="Date" value={prettyDate(payment.date)} />
            <Row label="Booking total" value={money(t.total)} />
            <Row label="Balance due" value={money(Math.max(0, t.total - paidFor(booking.id, payments)))} />
            <div className="mt-6">
              <p className="font-bold">Cancellation terms</p>
              <p>{settings.cancellationTerms}</p>
            </div>
            <div className="mt-12 flex justify-between">
              <span>Client signature</span>
              <span>For {venue.name}</span>
            </div>
          </div>
        )
      )}
    </div>
  );
}
