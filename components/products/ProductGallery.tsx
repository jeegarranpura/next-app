"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  // badge?: string;
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="lg:col-span-7 flex flex-col gap-md">
      <div className="relative group aspect-square rounded-lg overflow-hidden bg-surface-container kindred-shadow-1">
        <Image
          src={images[selectedIndex]}
          alt="Product"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority
        />
        {/* {badge && (
          <div className="absolute top-md left-md">
            <span className="bg-secondary-container text-on-secondary-container px-md py-xs rounded-full font-label-sm text-label-sm uppercase tracking-wider shadow-sm">
              {badge}
            </span>
          </div>
        )} */}
      </div>
      <div className="grid grid-cols-4 gap-md">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 ${
              selectedIndex === index
                ? "border-primary"
                : "border-transparent hover:border-outline-variant"
            }`}
          >
            <Image
              src={image}
              alt={`Thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="120px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
