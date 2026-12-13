"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { CalendarDays, Home, ListChecks, Phone, Plus, Presentation, Settings, Wallet, type LucideIcon } from "lucide-react";
import { useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import PrintArea from "./PrintArea";

type NavItem = { href: string; label: string; icon: LucideIcon; primary?: boolean };

// Phone bottom bar: five items max, primary action in the middle.
const bottomNav: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/new", label: "New", icon: Plus, primary: true },
  { href: "/bookings", label: "Bookings", icon: ListChecks },
  { href: "/enquiries", label: "Enquiries", icon: Phone },
];

// Large screens have room for every section in the sidebar.
const sideNav: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/bookings", label: "Bookings", icon: ListChecks },
  { href: "/enquiries", label: "Enquiries", icon: Phone },
  { href: "/dues", label: "Advances & dues", icon: Wallet },
  { href: "/settings", label: "Rate card & settings", icon: Settings },
];

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export default function AppShell({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const venue = useStore((s) => s.venue);
  const releaseExpiredPencils = useStore((s) => s.releaseExpiredPencils);

  useEffect(() => {
    if (hydrated) releaseExpiredPencils();
  }, [hydrated, releaseExpiredPencils]);

  if (!hydrated) return <LoadingSkeleton />;

  // Client-facing showcase runs full screen, without the staff app chrome.
  if (pathname.startsWith("/showcase")) return <>{children}</>;

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[264px_1fr] print:block">
      <a href="#main" className="sr-only z-50 rounded-xl bg-primary px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>

      {/* Sidebar — large screens */}
      <aside className="no-print sticky top-0 hidden h-dvh flex-col border-r border-line bg-white/60 px-4 py-5 lg:flex">
        <VenueName name={venue.name} city={venue.city} />
        <Link href="/new" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-dark">
          <Plus size={18} aria-hidden /> New quote & hold
        </Link>
        <nav aria-label="Main" className="mt-5 flex-1">
          <ul className="space-y-1">
            {sideNav.map(({ href, label, icon: Icon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors duration-150",
                      active ? "bg-primary-soft text-primary" : "text-ink-soft hover:bg-muted hover:text-ink",
                    )}
                  >
                    <Icon size={20} aria-hidden /> {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link href="/showcase" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-ink hover:brightness-95">
          <Presentation size={18} aria-hidden /> Show client
        </Link>
        <RoleSwitch className="mt-3" />
      </aside>

      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col sm:max-w-xl lg:max-w-3xl lg:px-8 print:max-w-none">
        {/* Header — phones and tablets */}
        <header className="no-print sticky top-0 z-30 border-b border-line bg-canvas/95 px-4 pb-2 pt-[max(env(safe-area-inset-top),12px)] backdrop-blur lg:hidden">
          <div className="flex items-center justify-between gap-2">
            <VenueName name={venue.name} city={venue.city} />
            <div className="-mr-2 flex shrink-0 items-center">
              <Link href="/showcase" className="mr-1 inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3.5 text-sm font-semibold text-ink hover:brightness-95">
                <Presentation size={18} aria-hidden /> <span className="hidden min-[380px]:inline">Show client</span>
                <span className="min-[380px]:hidden">Show</span>
              </Link>
              <HeaderIcon href="/dues" label="Advances & dues" icon={Wallet} active={isActive(pathname, "/dues")} />
              <HeaderIcon href="/settings" label="Rate card & settings" icon={Settings} active={isActive(pathname, "/settings")} />
            </div>
          </div>
          <RoleSwitch className="mt-2" />
        </header>

        <main id="main" className="flex-1 px-4 pb-32 pt-1 lg:px-0 lg:pb-12 lg:pt-4 print:hidden">
          {children}
        </main>
        <PrintArea />
      </div>

      {/* Bottom bar — phones and tablets */}
      <nav aria-label="Main" className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 pb-[max(env(safe-area-inset-bottom),6px)] backdrop-blur lg:hidden">
        <ul className="mx-auto grid max-w-md grid-cols-5 sm:max-w-xl">
          {bottomNav.map(({ href, label, icon: Icon, primary }) => {
            const active = isActive(pathname, href);
            return (
              <li key={href} className="flex justify-center">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 w-full flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors duration-150",
                    active ? "text-primary" : "text-ink-soft hover:text-ink",
                  )}
                >
                  {primary ? (
                    <span className="-mt-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 ring-4 ring-white">
                      <Icon size={24} aria-hidden />
                    </span>
                  ) : (
                    <span className={cn("flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150", active && "bg-primary-soft")}>
                      <Icon size={20} aria-hidden />
                    </span>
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

function VenueName({ name, city }: { name: string; city: string }) {
  return (
    <div className="min-w-0">
      <p className="truncate font-serif text-lg font-semibold leading-tight text-primary">{name}</p>
      <p className="text-xs text-ink-soft">{city} · demo data</p>
    </div>
  );
}

function HeaderIcon({ href, label, icon: Icon, active }: { href: string; label: string; icon: LucideIcon; active: boolean }) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-150",
        active ? "bg-primary-soft text-primary" : "text-ink-soft hover:bg-muted hover:text-ink",
      )}
    >
      <Icon size={20} aria-hidden />
    </Link>
  );
}

function RoleSwitch({ className }: { className?: string }) {
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);
  return (
    <div role="group" aria-label="Viewing as" className={cn("inline-flex rounded-full border border-line bg-white p-1 text-sm font-medium", className)}>
      {(["owner", "staff"] as const).map((r) => (
        <button
          key={r}
          type="button"
          aria-pressed={role === r}
          onClick={() => setRole(r)}
          className={cn(
            "min-h-10 flex-1 whitespace-nowrap rounded-full px-4 transition-colors duration-150",
            role === r ? "bg-primary text-white" : "text-ink-soft hover:text-ink",
          )}
        >
          {r === "owner" ? "Owner view" : "Staff view"}
        </button>
      ))}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="mx-auto max-w-md px-4 pt-5" aria-busy="true" aria-label="Loading">
      <div className="h-6 w-44 animate-pulse rounded-lg bg-line" />
      <div className="mt-2 h-4 w-28 animate-pulse rounded-lg bg-line" />
      <div className="mt-6 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-20 animate-pulse rounded-2xl bg-line" />
        ))}
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="mt-3 h-16 animate-pulse rounded-2xl bg-line" />
      ))}
    </div>
  );
}
