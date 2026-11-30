import { format, parseISO } from "date-fns";
import type { Booking, Slot } from "./types";

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const money = (n: number) => inr.format(n);

export const ymd = (d: Date) => format(d, "yyyy-MM-dd");

export const prettyDate = (s: string) => format(parseISO(s), "EEE, d MMM yyyy");

export const shortDate = (s: string) => format(parseISO(s), "d MMM");

export const uid = (prefix: string) =>
  `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-3)}`;

export const SLOT_LABEL: Record<Slot, string> = {
  morning: "Morning",
  evening: "Evening",
  fullDay: "Full day",
};

export function slotsOverlap(a: Slot, b: Slot) {
  return a === "fullDay" || b === "fullDay" || a === b;
}

/** Bookings that hold the same hall in an overlapping slot on the same date. */
export function findClashes(
  bookings: Booking[],
  hallId: string,
  date: string,
  slot: Slot,
  ignoreId?: string,
) {
  return bookings.filter(
    (b) =>
      b.id !== ignoreId &&
      (b.status === "pencil" || b.status === "confirmed") &&
      b.quote.hallId === hallId &&
      b.date === date &&
      slotsOverlap(b.slot, slot),
  );
}

export function waLink(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "");
  const withCode = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${withCode}?text=${encodeURIComponent(text)}`;
}
