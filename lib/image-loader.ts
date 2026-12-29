"use client";

import type { ImageLoaderProps } from "next/image";

/** Unsplash resizes on its own servers, so ask it for the size the page needs (never larger than the size in the data). */
function unsplash(src: string, width: number, quality?: number) {
  const url = new URL(src);
  const max = Number(url.searchParams.get("w")) || width;
  const w = Math.min(width, max);
  const h = Number(url.searchParams.get("h"));
  if (h) url.searchParams.set("h", String(Math.round((h * w) / max)));
  url.searchParams.set("w", String(w));
  url.searchParams.set("auto", "format");
  if (quality) url.searchParams.set("q", String(quality));
  return url.href;
}

/**
 * Image loader for next/image. Vercel's own optimizer has a monthly quota on the free plan and answers 402 for every
 * new picture once it is used up, so pictures are resized by Unsplash instead.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  return src.startsWith("https://images.unsplash.com/") ? unsplash(src, width, quality) : src;
}
