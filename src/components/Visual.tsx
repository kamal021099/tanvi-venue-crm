"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Camera,
  Car,
  ChevronLeft,
  ChevronRight,
  Drum,
  Flower2,
  Landmark,
  Lightbulb,
  Music,
  Sparkles,
  Trees,
  UtensilsCrossed,
  Zap,
  DoorOpen,
} from "lucide-react";
import { usePhotoUrl } from "@/lib/photos";
import type { Art } from "@/lib/types";
import { cn } from "@/lib/utils";

const ICONS = {
  hall: Landmark,
  lawn: Trees,
  stage: Flower2,
  mandap: Sparkles,
  entry: DoorOpen,
  lights: Lightbulb,
  food: UtensilsCrossed,
  music: Music,
  dhol: Drum,
  power: Zap,
  car: Car,
  camera: Camera,
} as const;

/** Styled placeholder used until real photos are uploaded. */
export function ArtTile({ art, label, className }: { art: Art; label?: string; className?: string }) {
  const Icon = ICONS[art.icon];
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${art.from}, ${art.to})` }}
    >
      <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden>
        <defs>
          <pattern id="mandala" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="10" fill="none" stroke="white" strokeWidth="1" />
            <circle cx="24" cy="24" r="3" fill="white" />
            <circle cx="0" cy="0" r="6" fill="none" stroke="white" strokeWidth="1" />
            <circle cx="48" cy="48" r="6" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mandala)" />
      </svg>
      <Icon className="relative text-white/90 drop-shadow" size={56} strokeWidth={1.4} aria-hidden />
      {label && (
        <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-xs font-medium text-white">
          {label}
        </span>
      )}
    </div>
  );
}

function PhotoImg({ id, alt }: { id: string; alt: string }) {
  const url = usePhotoUrl(id);
  if (!url) return <div className="h-full w-full animate-pulse bg-line" />;
  // eslint-disable-next-line @next/next/no-img-element -- local blob URLs, not optimisable
  return <img src={url} alt={alt} className="absolute inset-0 h-full w-full object-cover" />;
}

type Source = { kind: "upload"; id: string } | { kind: "stock"; url: string };

/**
 * Uploaded photos if the item has any, otherwise free-licence sample photos,
 * otherwise placeholder art. Sample photos that fail to load are skipped.
 */
export function Visual({
  photos,
  stock = [],
  art,
  alt,
  className,
  showSampleTag = true,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  photos: string[];
  stock?: string[];
  art: Art;
  alt: string;
  className?: string;
  showSampleTag?: boolean;
  sizes?: string;
}) {
  const [i, setI] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);

  const sources: Source[] =
    photos.length > 0
      ? photos.map((id) => ({ kind: "upload", id }))
      : stock.filter((u) => !failed.includes(u)).map((url) => ({ kind: "stock", url }));

  if (sources.length === 0) {
    return <ArtTile art={art} label={showSampleTag ? "Sample image" : undefined} className={className} />;
  }

  const idx = Math.min(i, sources.length - 1);
  const current = sources[idx];
  const go = (d: number) => (e: React.MouseEvent) => {
    e.stopPropagation();
    setI((idx + d + sources.length) % sources.length);
  };

  return (
    <div className={cn("relative overflow-hidden bg-line", className)}>
      {current.kind === "upload" ? (
        <PhotoImg id={current.id} alt={alt} />
      ) : (
        <Image
          key={current.url}
          src={current.url}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          onError={() => setFailed((f) => [...f, current.url])}
        />
      )}
      {current.kind === "stock" && showSampleTag && (
        <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-xs font-medium text-white">
          Sample photo
        </span>
      )}
      {sources.length > 1 && (
        <>
          <button type="button" onClick={go(-1)} className="absolute left-1.5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition-colors duration-150 hover:bg-black/65" aria-label={`Previous photo of ${alt}`}>
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button type="button" onClick={go(1)} className="absolute right-1.5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition-colors duration-150 hover:bg-black/65" aria-label={`Next photo of ${alt}`}>
            <ChevronRight size={20} aria-hidden />
          </button>
          <span className="sr-only" aria-live="polite">
            Photo {idx + 1} of {sources.length}
          </span>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1" aria-hidden>
            {sources.map((src, n) => (
              <span key={src.kind === "upload" ? src.id : src.url} className={cn("h-1.5 w-1.5 rounded-full", n === idx ? "bg-white" : "bg-white/50")} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
