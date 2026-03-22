"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  name: string;
  images: string[];
};

export function ProductGallery({ name, images }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-ink/6 bg-surface shadow-[0_24px_60px_rgba(31,28,24,0.08)]">
        <Image
          alt={name}
          className="object-cover"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 52vw"
          src={activeImage}
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {images.map((image) => (
          <button
            className={cn(
              "relative aspect-[4/5] overflow-hidden rounded-[22px] border border-ink/8 bg-surface-strong transition",
              activeImage === image && "border-ink/20",
            )}
            key={image}
            onClick={() => setActiveImage(image)}
            type="button"
          >
            <Image alt={`${name} preview`} className="object-cover" fill sizes="140px" src={image} />
          </button>
        ))}
      </div>
    </div>
  );
}
