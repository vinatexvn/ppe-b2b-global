"use client";

import type { ProductImage } from "@/data/ppe-schema";
import { useEffect, useState } from "react";

interface ProductPhotoFrameProps {
  readonly images: readonly [ProductImage, ...ProductImage[]];
  readonly compact?: boolean;
}

/**
 * Uniform 1:1 square MASCOT-style studio photograph stage for catalogue cards and comparison columns.
 * Pairs seamlessly with our 1000x1000 studio-framed WebP product assets so zero garments or boots are clipped.
 */
export function ProductPhotoFrame({ images }: ProductPhotoFrameProps) {
  const primary = images[0];
  const secondary = images[1];

  return (
    <div className="group/photo relative aspect-square w-full overflow-hidden bg-[#F3F4F7]">
      <img
        src={primary.url}
        alt={primary.alt}
        width={primary.width}
        height={primary.height}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-contain object-center transition-all duration-500 ease-out group-hover/card:scale-[1.055] ${
          secondary ? "group-hover/card:opacity-0" : ""
        }`}
      />
      {secondary && (
        <img
          src={secondary.url}
          alt={secondary.alt}
          width={secondary.width}
          height={secondary.height}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center opacity-0 transition-all duration-500 ease-out group-hover/card:scale-[1.055] group-hover/card:opacity-100"
        />
      )}
      {images.length > 1 && (
        <span className="pointer-events-none absolute top-2.5 right-2.5 rounded bg-zinc-950/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-2xs">
          {images.length} angles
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
 * Interactive 1:1 square studio product photo gallery for detail modals and product pages.
 */
export function ProductPhotoGallery({ sku, images }: ProductPhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [sku]);

  const activeImage = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-zinc-200 bg-[#F3F4F7]">
        <img
          src={activeImage.url}
          alt={activeImage.alt}
          width={activeImage.width}
          height={activeImage.height}
          decoding="async"
          className="h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.03]"
        />
        {images.length > 1 && (
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md bg-zinc-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-100">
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
                className={`group relative aspect-square overflow-hidden rounded-lg border bg-[#F3F4F7] transition focus:outline-none ${
                  isSelected
                    ? "border-[#FF5500] ring-2 ring-[#FF5500]/30"
                    : "border-zinc-200 opacity-80 hover:border-zinc-400 hover:opacity-100"
                }`}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain object-center"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
