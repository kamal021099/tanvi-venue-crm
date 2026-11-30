"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { CalendarDays, Home, ListChecks, Phone, Plus, Presentation, Settings, Wallet } from "lucide-react";
import { useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import PrintArea from "./PrintArea";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/new", label: "New", icon: Plus, primary: true },
  { href: "/bookings", label: "Bookings", icon: ListChecks },
  { href: "/enquiries", label: "Enquiries", icon: Phone },
];

export default function AppShell({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const venue = useStore((s) => s.venue);
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);
  const releaseExpiredPencils = useStore((s) => s.releaseExpiredPencils);

  useEffect(() => {
    if (hydrated) releaseExpiredPencils();
  }, [hydrated, releaseExpiredPencils]);

  if (!hydrated) {
    return <div className="flex min-h-dvh items-center justify-center text-sm text-ink-soft">Loading…</div>;
  }

  // Client-facing showcase runs full screen, without the staff app chrome.
  if (pathname.startsWith("/showcase")) return <>{children}</>;

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-cream shadow-sm print:max-w-none print:shadow-none">
      <header className="no-print sticky top-0 z-30 border-b border-line bg-cream/95 px-4 pb-3 pt-4 backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-serif text-lg font-semibold text-maroon">{venue.name}</p>
            <p className="text-xs text-ink-soft">{venue.city} · demo data</p>
          </div>
          <div className="flex items-center gap-1">
            <Link href="/showcase" className="inline-flex items-center gap-1.5 rounded-full bg-marigold px-3 py-1.5 text-xs font-semibold text-ink" aria-label="Show to client">
              <Presentation size={16} /> Show client
            </Link>
            <Link href="/dues" className="rounded-full p-2 text-ink-soft hover:bg-white" aria-label="Dues">
              <Wallet size={20} />
            </Link>
            <Link href="/settings" className="rounded-full p-2 text-ink-soft hover:bg-white" aria-label="Settings">
              <Settings size={20} />
            </Link>
          </div>
        </div>
        <div className="mt-3 inline-flex rounded-full border border-line bg-white p-0.5 text-xs font-medium">
          {(["owner", "staff"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={cn(
                "rounded-full px-3 py-1 capitalize transition",
                role === r ? "bg-maroon text-white" : "text-ink-soft",
              )}
            >
              {r === "owner" ? "Owner view" : "Staff view"}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 px-4 pb-28 pt-2 print:hidden">{children}</main>
      <PrintArea />

      <nav className="no-print fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-line bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur">
        <ul className="grid grid-cols-5">
          {nav.map(({ href, label, icon: Icon, primary }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href} className="flex justify-center">
                <Link
                  href={href}
                  className={cn(
                    "flex flex-col items-center gap-0.5 text-[11px] font-medium",
                    active ? "text-maroon" : "text-ink-soft",
                  )}
                >
                  {primary ? (
                    <span className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-white shadow-lg">
                      <Icon size={22} />
                    </span>
                  ) : (
                    <Icon size={20} />
                  )}
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
