"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { addDays, parseISO } from "date-fns";
import { buildSeed } from "./seed";
import type {
  Booking,
  Enquiry,
  Extra,
  Hall,
  MenuPackage,
  Payment,
  Role,
  Settings,
  Venue,
} from "./types";
import { uid, ymd } from "./utils";

/**
 * Demo data store. Everything lives in localStorage for now.
 * All reads/writes go through these actions so a real backend
 * (Postgres + API) can replace this file later without touching the UI.
 */
interface State {
  role: Role;
  venue: Venue;
  halls: Hall[];
  packages: MenuPackage[];
  extras: Extra[];
  settings: Settings;
  bookings: Booking[];
  payments: Payment[];
  enquiries: Enquiry[];
}

interface Actions {
  setRole: (r: Role) => void;
  addBooking: (b: Omit<Booking, "id" | "createdAt" | "createdBy">) => string;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  extendPencil: (id: string, days: number) => void;
  addPayment: (p: Omit<Payment, "id" | "receiptNo" | "receivedBy">) => Payment;
  decideDiscount: (id: string, approve: boolean) => void;
  releaseExpiredPencils: () => number;
  addEnquiry: (e: Omit<Enquiry, "id" | "createdAt">) => string;
  updateEnquiry: (id: string, patch: Partial<Enquiry>) => void;
  updateVenue: (v: Partial<Venue>) => void;
  updateSettings: (s: Partial<Settings>) => void;
  upsertHall: (h: Hall) => void;
  removeHall: (id: string) => void;
  upsertPackage: (p: MenuPackage) => void;
  removePackage: (id: string) => void;
  upsertExtra: (e: Extra) => void;
  removeExtra: (id: string) => void;
  resetDemo: () => void;
}

const fresh = (): State => ({ role: "owner", ...buildSeed() });

const upsert = <T extends { id: string }>(list: T[], item: T) =>
  list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item];

export const useStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      ...fresh(),

      setRole: (role) => set({ role }),

      addBooking: (b) => {
        const id = uid("bk");
        set((s) => ({
          bookings: [...s.bookings, { ...b, id, createdBy: s.role, createdAt: new Date().toISOString() }],
        }));
        return id;
      },

      updateBooking: (id, patch) =>
        set((s) => ({ bookings: s.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) })),

      extendPencil: (id, days) =>
        set((s) => ({
          bookings: s.bookings.map((b) => {
            if (b.id !== id) return b;
            const base = b.pencilExpiresOn && parseISO(b.pencilExpiresOn) > new Date() ? parseISO(b.pencilExpiresOn) : new Date();
            return { ...b, pencilExpiresOn: ymd(addDays(base, days)) };
          }),
        })),

      addPayment: (p) => {
        const s = get();
        const next =
          s.payments.reduce((max, x) => Math.max(max, Number(x.receiptNo.split("-")[1]) || 0), 100) + 1;
        const payment: Payment = { ...p, id: uid("pay"), receiptNo: `SMB-${next}`, receivedBy: s.role };
        set({ payments: [...s.payments, payment] });
        return payment;
      },

      decideDiscount: (id, approve) =>
        set((s) => ({
          bookings: s.bookings.map((b) =>
            b.id !== id
              ? b
              : approve
                ? { ...b, discountApproval: "approved" }
                : {
                    ...b,
                    discountApproval: "rejected",
                    quote: { ...b.quote, discountPct: Math.min(b.quote.discountPct, s.settings.staffDiscountCapPct) },
                  },
          ),
        })),

      releaseExpiredPencils: () => {
        const today = ymd(new Date());
        let released = 0;
        set((s) => ({
          bookings: s.bookings.map((b) => {
            if (b.status === "pencil" && b.pencilExpiresOn && b.pencilExpiresOn < today) {
              released++;
              return { ...b, status: "cancelled", notes: `${b.notes ?? ""} Pencil expired on ${b.pencilExpiresOn}.`.trim() };
            }
            return b;
          }),
        }));
        return released;
      },

      addEnquiry: (e) => {
        const id = uid("enq");
        set((s) => ({ enquiries: [{ ...e, id, createdAt: new Date().toISOString() }, ...s.enquiries] }));
        return id;
      },

      updateEnquiry: (id, patch) =>
        set((s) => ({ enquiries: s.enquiries.map((e) => (e.id === id ? { ...e, ...patch } : e)) })),

      updateVenue: (v) => set((s) => ({ venue: { ...s.venue, ...v } })),
      updateSettings: (v) => set((s) => ({ settings: { ...s.settings, ...v } })),
      upsertHall: (h) => set((s) => ({ halls: upsert(s.halls, h) })),
      removeHall: (id) => set((s) => ({ halls: s.halls.filter((h) => h.id !== id) })),
      upsertPackage: (p) => set((s) => ({ packages: upsert(s.packages, p) })),
      removePackage: (id) => set((s) => ({ packages: s.packages.filter((p) => p.id !== id) })),
      upsertExtra: (e) => set((s) => ({ extras: upsert(s.extras, e) })),
      removeExtra: (id) => set((s) => ({ extras: s.extras.filter((e) => e.id !== id) })),

      resetDemo: () => set({ ...fresh(), role: get().role }),
    }),
    {
      name: "venue-demo-v1",
      storage: createJSONStorage(() => localStorage),
      version: 3,
      // Demo only: when the data shape changes, start again from fresh mock data.
      migrate: (persisted) => ({ ...fresh(), role: (persisted as Partial<State>)?.role ?? "owner" }) as State & Actions,
    },
  ),
);

/** True once the store has loaded from localStorage (always false during server prerender). */
export function useHydrated() {
  return useSyncExternalStore(
    (cb) => useStore.persist.onFinishHydration(cb),
    () => useStore.persist.hasHydrated(),
    () => false,
  );
}

export const useIsOwner = () => useStore((s) => s.role === "owner");
