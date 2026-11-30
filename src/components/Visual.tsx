"use client";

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
      <Icon className="relative text-white/90 drop-shadow" size={56} strokeWidth={1.4} />
      {label && (
        <span className="absolute bottom-2 left-2 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-medium text-white">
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
  return <img src={url} alt={alt} className="h-full w-full object-cover" />;
}

/** Photo carousel if the item has photos, otherwise its placeholder art. */
export function Visual({
  photos,
  art,
  alt,
  className,
  showSampleTag = true,
}: {
  photos: string[];
  art: Art;
  alt: string;
  className?: string;
  showSampleTag?: boolean;
}) {
  const [i, setI] = useState(0);
  if (photos.length === 0) {
    return <ArtTile art={art} label={showSampleTag ? "Sample image" : undefined} className={className} />;
  }
  const idx = Math.min(i, photos.length - 1);
  const go = (d: number) => (e: React.MouseEvent) => {
    e.stopPropagation();
    setI((idx + d + photos.length) % photos.length);
  };
  return (
    <div className={cn("relative overflow-hidden bg-line", className)}>
      <PhotoImg id={photos[idx]} alt={alt} />
      {photos.length > 1 && (
        <>
          <button onClick={go(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-1.5 text-white" aria-label="Previous photo">
            <ChevronLeft size={18} />
          </button>
          <button onClick={go(1)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-1.5 text-white" aria-label="Next photo">
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
            {photos.map((p, n) => (
              <span key={p} className={cn("h-1.5 w-1.5 rounded-full", n === idx ? "bg-white" : "bg-white/50")} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
