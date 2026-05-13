"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  alt: string;
};

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem]">
          <Image
            src={images[activeIndex]}
            alt={alt}
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
          />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((src, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`overflow-hidden rounded-[1.15rem] border bg-white transition ${
                isActive
                  ? "border-sky-500 shadow-md ring-2 ring-sky-200"
                  : "border-slate-200 shadow-sm hover:border-sky-300"
              }`}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={isActive}
            >
              <div className="relative aspect-square overflow-hidden rounded-[1rem]">
                <Image
                  src={src}
                  alt={`${alt} thumbnail ${index + 1}`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 25vw, 10vw"
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
