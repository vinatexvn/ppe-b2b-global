"use client";

import type { ProductImage } from "@/data/ppe-schema";
import { useEffect, useState } from "react";

interface ProductPhotoFrameProps {
  readonly images: readonly [ProductImage, ...ProductImage[]];
  readonly compact?: boolean;
}

/**
 * Primary product photograph frame for catalogue cards and comparison columns.
 */
export function ProductPhotoFrame({ images, compact = false }: ProductPhotoFrameProps) {
  const primary = images[0];

  return (
    <div
      className={`group relative w-full overflow-hidden bg-slate-100 ${
        compact ? "aspect-4/3" : "aspect-4/3"
      }`}
    >
      <img
        src={primary.url}
        alt={primary.alt}
        width={primary.width}
        height={primary.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
      />
      {images.length > 1 && (
        <span className="pointer-events-none absolute top-2.5 right-2.5 rounded bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-2xs">
          {images.length} photos
        </span>
      )}
    </div>
  );
}

interface ProductPhotoGalleryProps {
  readonly sku: string;
  readonly images: readonly [ProductImage, ...ProductImage[]];
}

/**
 * Interactive multi-angle product photo gallery with thumbnail selector for detail views.
 */
export function ProductPhotoGallery({ sku, images }: ProductPhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [sku]);

  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
        <img
          src={activeImage.url}
          alt={activeImage.alt}
          width={activeImage.width}
          height={activeImage.height}
          decoding="async"
          className="h-full w-full object-contain object-center"
        />
        {images.length > 1 && (
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-100">
            Angle {activeIndex + 1} / {images.length}
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div
          role="group"
          aria-label={`Product photo angles for ${sku}`}
          className="grid grid-cols-3 gap-2.5"
        >
          {images.map((img, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={img.url}
                type="button"
                aria-pressed={isSelected}
                aria-label={`View angle ${index + 1} of ${images.length} for ${sku}`}
                onClick={() => setActiveIndex(index)}
                className={`group relative aspect-4/3 overflow-hidden rounded-lg border bg-slate-100 transition focus:outline-none ${
                  isSelected
                    ? "border-orange-600 ring-2 ring-orange-600/30"
                    : "border-slate-200 opacity-80 hover:border-slate-400 hover:opacity-100"
                }`}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
