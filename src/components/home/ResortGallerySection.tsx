"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";

export default function ResortGallerySection() {
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  // Seamless continuous infinite right scroll animation (mobile-safe integer accumulator)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animId: number;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const delta = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!isHoveredRef.current && el) {
        carry += delta * 0.052;
        const step = Math.floor(carry);

        if (step >= 1) {
          carry -= step;
          el.scrollLeft += step;

          const firstChild = el.children[0] as HTMLElement | undefined;
          const secondSetChild = el.children[GALLERY_ITEMS.length] as HTMLElement | undefined;
          const loopWidth =
            firstChild && secondSetChild
              ? secondSetChild.offsetLeft - firstChild.offsetLeft
              : el.scrollWidth / 3;

          if (loopWidth > 20) {
            if (el.scrollLeft >= loopWidth * 2) {
              el.scrollLeft -= loopWidth;
            } else if (el.scrollLeft <= 2) {
              el.scrollLeft += loopWidth;
            }
          }
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      isHoveredRef.current = true;
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(() => {
        isHoveredRef.current = false;
      }, 3000);
    }
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedItemIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItemIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedItemIndex((prev) =>
          prev !== null ? (prev > 0 ? prev - 1 : GALLERY_ITEMS.length - 1) : null
        );
      } else if (e.key === "ArrowRight") {
        setSelectedItemIndex((prev) =>
          prev !== null ? (prev < GALLERY_ITEMS.length - 1 ? prev + 1 : 0) : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItemIndex]);

  const activeItem =
    selectedItemIndex !== null ? GALLERY_ITEMS[selectedItemIndex] : null;

  // Tripled list for infinite continuous loop
  const continuousGallery = [
    ...GALLERY_ITEMS.map((item, idx) => ({ ...item, uniqueKey: `g1-${item.id}-${idx}`, originalIndex: idx })),
    ...GALLERY_ITEMS.map((item, idx) => ({ ...item, uniqueKey: `g2-${item.id}-${idx}`, originalIndex: idx })),
    ...GALLERY_ITEMS.map((item, idx) => ({ ...item, uniqueKey: `g3-${item.id}-${idx}`, originalIndex: idx })),
  ];

  return (
    <section id="resort-gallery-section" className="py-20 sm:py-28 bg-[#fdfcf8] overflow-hidden reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-500 mb-1.5">
            VISUAL GALLERY
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-light text-[#0f172a] tracking-tight">
            Resorts, Villas &amp; <span className="font-semibold text-[#040d1a]">Tours Gallery</span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-stone-600 font-light">
            Moments from handpicked pool villas, hill station tea chalets, overwater bungalows, and mountain escapes
          </p>
        </div>

        {/* Carousel Container with Left/Right Arrow Buttons */}
        <div className="relative group/carousel overflow-hidden">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Scroll left"
            className="hidden sm:flex absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-lg border border-stone-200 items-center justify-center text-stone-700 hover:text-black hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="Scroll right"
            className="hidden sm:flex absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-lg border border-stone-200 items-center justify-center text-stone-700 hover:text-black hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Smooth Continuous Scrollable Gallery Row */}
          <div
            ref={scrollRef}
            onMouseEnter={() => (isHoveredRef.current = true)}
            onMouseLeave={() => (isHoveredRef.current = false)}
            onTouchStart={() => (isHoveredRef.current = true)}
            onTouchEnd={() => {
              setTimeout(() => {
                isHoveredRef.current = false;
              }, 2500);
            }}
            onTouchCancel={() => {
              setTimeout(() => {
                isHoveredRef.current = false;
              }, 2000);
            }}
            className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 overscroll-x-contain"
          >
            {continuousGallery.map((item) => (
              <div
                key={item.uniqueKey}
                onClick={() => setSelectedItemIndex(item.originalIndex)}
                className="group relative shrink-0 w-[270px] sm:w-[340px] aspect-16/11 overflow-hidden rounded-2xl bg-[#e8e0d2] cursor-pointer border border-stone-200/80 shadow-xs hover:shadow-xl transition-all duration-500"
              >
                <Image
                  src={item.image}
                  alt="Planet Root Resort & Villa Gallery photograph"
                  fill
                  sizes="(max-width: 640px) 280px, 350px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* View All Button at the bottom of the section */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <Link
            href="/stays"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-stone-300 hover:border-black bg-white hover:bg-[#040d1a] text-stone-800 hover:text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer"
          >
            <span>View All Photos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Pure & Minimal Lightbox Modal */}
      {activeItem && selectedItemIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItemIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/95 backdrop-blur-md animate-fadeIn"
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedItemIndex(null)}
            aria-label="Close Lightbox"
            className="absolute top-5 right-5 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Arrow Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedItemIndex((prev) =>
                prev !== null ? (prev > 0 ? prev - 1 : GALLERY_ITEMS.length - 1) : null
              );
            }}
            aria-label="Previous Image"
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedItemIndex((prev) =>
                prev !== null ? (prev < GALLERY_ITEMS.length - 1 ? prev + 1 : 0) : null
              );
            }}
            aria-label="Next Image"
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            <div className="relative w-full h-[70vh] sm:h-[80vh] rounded-2xl overflow-hidden">
              <Image
                src={activeItem.image}
                alt="Planet Root Resort & Villa Gallery photograph"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-contain"
              />
            </div>

            {/* Understated Minimal Image Counter */}
            <div className="mt-3 text-stone-400 text-xs font-medium tracking-widest">
              {selectedItemIndex + 1} / {GALLERY_ITEMS.length}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
