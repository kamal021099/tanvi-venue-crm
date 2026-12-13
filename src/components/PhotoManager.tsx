"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { deletePhoto, savePhoto, usePhotoUrl } from "@/lib/photos";
import type { Art } from "@/lib/types";
import { ArtTile } from "./Visual";

const MAX = 6;

function Thumb({ id, n, onRemove }: { id: string; n: number; onRemove: () => void }) {
  const url = usePhotoUrl(id);
  return (
    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-line">
      {/* eslint-disable-next-line @next/next/no-img-element -- local blob URL */}
      {url && <img src={url} alt={`Photo ${n}`} className="h-full w-full object-cover" />}
      {/* 44px hit area, small visible chip in the corner */}
      <button type="button" onClick={onRemove} className="absolute right-0 top-0 flex h-11 w-11 items-start justify-end p-1" aria-label={`Remove photo ${n}`}>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink/75 text-white">
          <X size={14} aria-hidden />
        </span>
      </button>
    </div>
  );
}

export function PhotoManager({
  photos,
  art,
  onChange,
}: {
  photos: string[];
  art: Art;
  onChange: (photos: string[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function add(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError(null);
    try {
      const room = MAX - photos.length;
      const ids = await Promise.all([...files].slice(0, room).map(savePhoto));
      onChange([...photos, ...ids]);
    } catch {
      setError("Couldn't add that photo. Try a JPG or PNG.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <span className="mb-1 block text-sm font-medium text-ink">Photos for the client showcase</span>
      <div className="flex gap-2 overflow-x-auto pb-1 pt-1">
        {photos.length === 0 && <ArtTile art={art} className="h-20 w-20 shrink-0 rounded-xl [&_svg]:scale-50" />}
        {photos.map((id, i) => (
          <Thumb
            key={id}
            id={id}
            n={i + 1}
            onRemove={() => {
              deletePhoto(id);
              onChange(photos.filter((p) => p !== id));
            }}
          />
        ))}
        {photos.length < MAX && (
          <button
            type="button"
            onClick={() => input.current?.click()}
            disabled={busy}
            aria-busy={busy}
            className="flex h-20 w-20 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line-strong text-xs font-medium text-ink-soft transition-colors duration-150 hover:border-primary hover:text-primary"
          >
            <ImagePlus size={20} aria-hidden />
            {busy ? "Adding…" : "Add photo"}
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-danger-ink">
          {error}
        </p>
      )}
      <p className="mt-1 text-xs text-ink-soft">Up to {MAX} photos. Stored on this device only.</p>
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => add(e.target.files)} />
    </div>
  );
}
