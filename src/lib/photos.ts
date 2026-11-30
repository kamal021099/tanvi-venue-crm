"use client";

import { useEffect, useState } from "react";
import { del, get, set } from "idb-keyval";
import { uid } from "./utils";

/**
 * Photos are kept in the browser's IndexedDB (localStorage is too small for images).
 * Only the photo IDs live in the main store.
 */

const MAX_SIDE = 1600;
const QUALITY = 0.78;

async function compress(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not process image"))), "image/jpeg", QUALITY),
  );
}

export async function savePhoto(file: File): Promise<string> {
  const id = uid("photo");
  await set(id, await compress(file));
  return id;
}

export async function deletePhoto(id: string) {
  await del(id);
}

const cache = new Map<string, string>();

export function usePhotoUrl(id: string | undefined) {
  const [url, setUrl] = useState<string | null>(id ? (cache.get(id) ?? null) : null);

  useEffect(() => {
    if (!id || cache.has(id)) return;
    let alive = true;
    get<Blob>(id).then((blob) => {
      if (!blob || !alive) return;
      const u = URL.createObjectURL(blob);
      cache.set(id, u);
      setUrl(u);
    });
    return () => {
      alive = false;
    };
  }, [id]);

  return id ? (cache.get(id) ?? url) : null;
}
