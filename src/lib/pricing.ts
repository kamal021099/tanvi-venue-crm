import type { Booking, Payment, QuoteSnapshot } from "./types";

export interface QuoteTotals {
  hall: number;
  catering: number;
  extras: number;
  subtotal: number;
  discount: number;
  taxable: number;
  gst: number;
  total: number;
}

export function quoteTotals(q: QuoteSnapshot): QuoteTotals {
  const hall = q.hallPrice;
  const catering = q.pricePerPlate * q.plates;
  const extras = q.extras.reduce((sum, e) => sum + e.price, 0);
  const subtotal = hall + catering + extras;
  const discount = Math.round((subtotal * q.discountPct) / 100);
  const taxable = subtotal - discount;
  const gst = q.gstOn ? Math.round((taxable * q.gstRatePct) / 100) : 0;
  return { hall, catering, extras, subtotal, discount, taxable, gst, total: taxable + gst };
}

export function paidFor(bookingId: string, payments: Payment[]): number {
  return payments.filter((p) => p.bookingId === bookingId).reduce((s, p) => s + p.amount, 0);
}

export function dueFor(b: Booking, payments: Payment[]): number {
  return Math.max(0, quoteTotals(b.quote).total - paidFor(b.id, payments));
}
