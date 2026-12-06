"use client";

import Image from "next/image";
import { useState } from "react";
import { PRODUCT_GALLERY } from "@/data/gallery";
import { cn } from "@/lib/cn";
import { ChevronLeft, ChevronRight } from "./icons";

export default function ProductGallery() {
  const [photoIndex, setPhotoIndex] = useState(0);

  const goPhoto = (dir: -1 | 1) => {
    setPhotoIndex((i) => (i + dir + PRODUCT_GALLERY.length) % PRODUCT_GALLERY.length);
  };

  const shot = PRODUCT_GALLERY[photoIndex];

  return (
    <section
      data-testid="main-photo"
      className="relative h-93.75 w-full overflow-hidden bg-nike-light"
    >
      <Image
        key={shot.src}
        src={shot.src}
        alt={shot.alt}
        fill
        priority={photoIndex === 0}
        className="animate-fade-in object-contain object-center"
        sizes="375px"
      />

      <button
        type="button"
        onClick={() => goPhoto(-1)}
        aria-label="Previous photo"
        className="absolute top-1/2 left-3 z-1 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-nike-black shadow-sm"
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        onClick={() => goPhoto(1)}
        aria-label="Next photo"
        className="absolute top-1/2 right-3 z-1 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-nike-black shadow-sm"
      >
        <ChevronRight />
      </button>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
        {PRODUCT_GALLERY.map((item, i) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Photo ${i + 1}`}
            aria-current={i === photoIndex ? true : undefined}
            onClick={() => setPhotoIndex(i)}
            className={cn(
              "h-1 rounded-full transition-all",
              i === photoIndex ? "w-5 bg-nike-black" : "w-1 bg-nike-black/30",
            )}
          />
        ))}
      </div>
    </section>
  );
}
