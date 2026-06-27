"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { HERO_IMAGE } from "@/constants/mockData";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const amount = 5;
      const x = ((window.innerWidth / 2 - e.pageX) / 100) * amount;
      const y = ((window.innerHeight / 2 - e.pageY) / 100) * amount;
      if (heroRef.current) {
        heroRef.current.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
      }
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative h-[870px] min-h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          ref={heroRef}
          className="w-full h-full bg-cover bg-center transition-transform duration-10000 scale-105"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent" />
      </div>
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-margin-desktop">
        <div className="max-w-2xl text-white">
          <span className="inline-block font-label-sm text-label-sm uppercase tracking-widest mb-md bg-secondary-container/20 backdrop-blur-md px-md py-xs rounded-full text-secondary-fixed">
            Autumn Heritage Collection
          </span>
          <h1 className="font-display-lg text-display-lg leading-tight mb-lg drop-shadow-md">
            Elevated Comfort for <br /> Your Kindred Souls
          </h1>
          <p className="font-body-md text-body-md mb-xl text-surface-variant">
            Discover bespoke accessories and wellness rituals designed with
            ancestral warmth and modern sophistication.
          </p>
          <div className="flex flex-wrap gap-md">
            <Link
              href="/products"
              className="bg-primary text-on-primary px-xl py-md rounded-full font-body-md hover:bg-primary/90 transition-all kindred-shadow-2"
            >
              Shop Collection
            </Link>
            <button className="bg-white/10 backdrop-blur-lg border border-white/30 text-white px-xl py-md rounded-full font-body-md hover:bg-white/20 transition-all">
              Explore Heritage
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
