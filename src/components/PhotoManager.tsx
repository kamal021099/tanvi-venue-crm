"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { deletePhoto, savePhoto, usePhotoUrl } from "@/lib/photos";
import type { Art } from "@/lib/types";
import { ArtTile } from "./Visual";

const MAX = 6;

function Thumb({ id, onRemove }: { id: string; onRemove: () => void }) {
  const url = usePhotoUrl(id);
  return (
    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-line">
      {/* eslint-disable-next-line @next/next/no-img-element -- local blob URL */}
      {url && <img src={url} alt="" className="h-full w-full object-cover" />}
      <button type="button" onClick={onRemove} className="absolute right-0.5 top-0.5 rounded-full bg-black/50 p-0.5 text-white" aria-label="Remove photo">
        <X size={12} />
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
      <span className="mb-1 block text-xs font-medium text-ink-soft">Photos for the client showcase</span>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {photos.length === 0 && <ArtTile art={art} className="h-16 w-16 shrink-0 rounded-xl [&_svg]:scale-50" />}
        {photos.map((id) => (
          <Thumb
            key={id}
            id={id}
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
            className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-ink-soft/40 text-[10px] text-ink-soft"
          >
            <ImagePlus size={18} />
            {busy ? "Adding…" : "Add"}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => add(e.target.files)} />
    </div>
  );
}
