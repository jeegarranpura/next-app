"use client";

import { useRef } from "react";
import type { ShowcaseProduct } from "@/constants/mockData";
import { Product as ProductType } from "@/types/producst";
import ProductCard from "@/components/products/ProductCard";

interface BestSellersProps {
  products: ProductType[];
}

export default function BestSellers({ products }: BestSellersProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-xl bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-margin-desktop">
        <div className="flex items-center justify-between mb-xl">
          <h2 className="font-display-lg text-headline-lg text-primary">
            Curated Best Sellers
          </h2>
          <div className="flex gap-sm">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-white hover:border-primary transition-all shadow-sm"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-white hover:border-primary transition-all shadow-sm"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div
          ref={scrollRef}
          className="flex overflow-x-auto no-scrollbar gap-gutter pb-md"
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="carousel"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
