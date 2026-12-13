"use client";

import { AlertTriangle, CheckCircle2, ChevronRight, Info, X, type LucideIcon } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import type { BookingStatus, EnquiryStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ buttons */

type Variant = "primary" | "accent" | "secondary" | "ghost" | "danger" | "whatsapp";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark active:bg-primary-dark",
  accent: "bg-accent text-ink hover:brightness-95 active:brightness-90",
  secondary: "border border-line-strong bg-white text-ink hover:bg-muted active:bg-muted",
  ghost: "text-ink-soft hover:bg-muted hover:text-ink active:bg-muted",
  danger: "border border-danger/40 bg-white text-danger-ink hover:bg-danger-soft active:bg-danger-soft",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-dark active:bg-whatsapp-dark",
};

/** Shared button look. Every size keeps a 44px minimum touch target. */
export function buttonClass(variant: Variant = "primary", size: "md" | "sm" = "md") {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-150 select-none",
    "disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40",
    size === "md" ? "px-4 text-sm" : "px-3 text-sm",
    variants[variant],
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "md" | "sm" }) {
  return <button type={type} className={cn(buttonClass(variant, size), className)} {...props} />;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: "md" | "sm" }) {
  return <a className={cn(buttonClass(variant, size), className)} {...props} />;
}

/** Icon-only button: always 44×44 and always labelled. */
export function IconButton({
  label,
  icon: Icon,
  className,
  size = 20,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; icon: LucideIcon; size?: number }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors duration-150 hover:bg-muted hover:text-ink",
        className,
      )}
      {...props}
    >
      <Icon size={size} aria-hidden />
    </button>
  );
}

/* --------------------------------------------------------- toggle controls */

/** Filter / tab pills. Pressed state is exposed to screen readers. */
export function Chips<T extends string>({
  options,
  value,
  onChange,
  label,
  render = (o) => o,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  render?: (o: T) => ReactNode;
}) {
  return (
    <div role="group" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={cn(
            "min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors duration-150",
            value === o
              ? "border-primary bg-primary text-white"
              : "border-line bg-white text-ink-soft hover:border-line-strong hover:text-ink",
          )}
        >
          {render(o)}
        </button>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- layout */

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border border-line bg-white p-4", className)}>{children}</div>;
}

export function PageTitle({ children, sub, action }: { children: ReactNode; sub?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mt-4 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink">{children}</h1>
        {sub && <p className="mt-0.5 text-sm text-ink-soft">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className={cn("mb-2 mt-6 flex items-center justify-between gap-2", !!action && "-mb-0.5 mt-4")}>
      <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{children}</h2>
      {action}
    </div>
  );
}

/** Small text link used as a section action ("All", "Details"); padded to a 44px target. */
export const sectionLinkClass =
  "inline-flex min-h-11 items-center gap-0.5 rounded-lg px-2 text-sm font-medium text-primary hover:bg-primary-soft";

export function Stat({ label, value, tone }: { label: string; value: string; tone?: "alert" }) {
  return (
    <div className={cn("rounded-2xl border p-3", tone === "alert" ? "border-primary/25 bg-primary-soft" : "border-line bg-white")}>
      <p className={cn("tabular text-2xl font-semibold leading-tight", tone === "alert" ? "text-primary" : "text-ink")}>{value}</p>
      <p className="mt-0.5 text-xs text-ink-soft">{label}</p>
    </div>
  );
}

/** Tappable list row: title, secondary line, optional trailing content, chevron. */
export function ListRow({
  title,
  sub,
  right,
  lead,
  onClick,
}: {
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  lead?: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-16 w-full items-center gap-3 rounded-2xl border border-line bg-white p-3 text-left transition-colors duration-150 hover:border-primary/30 hover:bg-white active:bg-muted"
    >
      {lead}
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-ink">{title}</span>
        {sub && <span className="block truncate text-sm text-ink-soft">{sub}</span>}
      </span>
      <span className="flex shrink-0 items-center gap-1.5">
        {right}
        <ChevronRight size={18} className="text-ink-soft" aria-hidden />
      </span>
    </button>
  );
}

/* ----------------------------------------------------------------- forms */

export function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1 block text-sm font-medium text-ink">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-1 flex items-start gap-1 text-xs font-medium text-danger-ink">
          <AlertTriangle size={14} className="mt-px shrink-0" aria-hidden /> {error}
        </span>
      ) : (
        hint && <span className="mt-1 block text-xs text-ink-soft">{hint}</span>
      )}
    </label>
  );
}

// 16px text on phones stops iOS zooming into the field on focus.
const inputCls =
  "min-h-11 w-full rounded-xl border border-line-strong bg-white px-3 py-2 text-base text-ink outline-none transition-colors duration-150 placeholder:text-ink-soft/70 hover:border-line-strong focus:border-primary focus:ring-2 focus:ring-primary/20 sm:text-sm disabled:bg-muted";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(inputCls, props.className)} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cn(inputCls, "pr-8", props.className)} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(inputCls, props.className)} />;
}

/** Checkbox with its label as a full-width 44px row. */
export function CheckRow({
  checked,
  onChange,
  children,
  aside,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <label className="-mx-2 flex min-h-11 items-center justify-between gap-3 rounded-xl px-2 text-sm hover:bg-muted">
      <span className="flex items-center gap-3">
        <input type="checkbox" className="h-5 w-5 shrink-0" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span>{children}</span>
      </span>
      {aside && <span className="tabular shrink-0 text-ink-soft">{aside}</span>}
    </label>
  );
}

/* ---------------------------------------------------------------- status */

const statusStyle: Record<BookingStatus | EnquiryStatus | "expiring", string> = {
  pencil: "bg-warning-soft text-warning-ink",
  confirmed: "bg-success-soft text-success-ink",
  completed: "bg-neutral-soft text-neutral-ink",
  cancelled: "bg-danger-soft text-danger-ink line-through",
  new: "bg-info-soft text-info-ink",
  quoted: "bg-quoted-soft text-quoted-ink",
  booked: "bg-success-soft text-success-ink",
  lost: "bg-neutral-soft text-neutral-ink",
  expiring: "bg-danger-soft text-danger-ink",
};

const statusLabel: Record<string, string> = {
  pencil: "Pencil",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  new: "New",
  quoted: "Quoted",
  booked: "Booked",
  lost: "Lost",
  expiring: "Expiring",
};

export function StatusBadge({ status }: { status: keyof typeof statusStyle }) {
  return (
    <span className={cn("inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold", statusStyle[status])}>
      {statusLabel[status]}
    </span>
  );
}

/** Small tinted pill for counts and deadlines ("Tomorrow", "₹40,000 due"). */
export function Pill({ tone, children }: { tone: "danger" | "warning" | "success" | "brand"; children: ReactNode }) {
  const tones = {
    danger: "bg-danger-soft text-danger-ink",
    warning: "bg-warning-soft text-warning-ink",
    success: "bg-success-soft text-success-ink",
    brand: "bg-primary-soft text-primary",
  };
  return <span className={cn("tabular inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold", tones[tone])}>{children}</span>;
}

const noticeTone = {
  danger: { cls: "bg-danger-soft text-danger-ink", icon: AlertTriangle },
  warning: { cls: "bg-warning-soft text-warning-ink", icon: AlertTriangle },
  success: { cls: "bg-success-soft text-success-ink", icon: CheckCircle2 },
  info: { cls: "bg-info-soft text-info-ink", icon: Info },
};

/** Inline message with an icon, so meaning never depends on colour alone. */
export function Notice({
  tone,
  children,
  className,
  live,
}: {
  tone: keyof typeof noticeTone;
  children: ReactNode;
  className?: string;
  live?: boolean;
}) {
  const { cls, icon: Icon } = noticeTone[tone];
  return (
    <div role={live ? (tone === "danger" ? "alert" : "status") : undefined} className={cn("flex gap-2.5 rounded-xl p-3 text-sm", cls, className)}>
      <Icon size={18} className="mt-px shrink-0" aria-hidden />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

/* ----------------------------------------------------------------- sheet */

/**
 * Bottom sheet on phones, centred dialog on larger screens.
 * Modal semantics: labelled, Escape closes, focus moves in and comes back, page doesn't scroll behind.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panel.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key !== "Tab" || !panel.current) return;
      // Keep Tab inside the dialog.
      const items = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      before?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 print:hidden">
      <div className="absolute inset-0 animate-fade-in bg-ink/45" onClick={onClose} aria-hidden />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative max-h-[92dvh] w-full max-w-lg animate-sheet-in overflow-y-auto overscroll-contain rounded-t-3xl bg-canvas px-5 pb-[max(env(safe-area-inset-bottom),20px)] pt-2 shadow-2xl outline-none sm:rounded-3xl sm:pt-5"
      >
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-line-strong/50 sm:hidden" aria-hidden />
        <div className="sticky -top-2 z-10 -mx-5 mb-3 flex items-center justify-between gap-2 bg-canvas px-5 py-1 sm:-top-5">
          <h2 id={titleId} className="min-w-0 truncate font-serif text-xl font-semibold text-ink">
            {title}
          </h2>
          <IconButton label="Close" icon={X} onClick={onClose} className="-mr-2" />
        </div>
        {children}
      </div>
    </div>
  );
}

export function Empty({ children, icon: Icon }: { children: ReactNode; icon?: LucideIcon }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line-strong px-6 py-7 text-center text-sm text-ink-soft">
      {Icon && <Icon size={22} className="text-line-strong" aria-hidden />}
      <p>{children}</p>
    </div>
  );
}
