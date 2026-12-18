"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { useSmoothCarousel } from "@/lib/use-smooth-carousel";

export default function ResortGallerySection() {
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  const { scrollRef, scrollByStep, carouselInteractionProps } = useSmoothCarousel({
    itemCount: GALLERY_ITEMS.length,
    speedPxPerMs: 0.044,
  });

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

  const activeItem = selectedItemIndex !== null ? GALLERY_ITEMS[selectedItemIndex] : null;

  const continuousGallery = [
    ...GALLERY_ITEMS.map((item, idx) => ({ ...item, uniqueKey: `g1-${item.id}-${idx}`, originalIndex: idx })),
    ...GALLERY_ITEMS.map((item, idx) => ({ ...item, uniqueKey: `g2-${item.id}-${idx}`, originalIndex: idx })),
    ...GALLERY_ITEMS.map((item, idx) => ({ ...item, uniqueKey: `g3-${item.id}-${idx}`, originalIndex: idx })),
  ];

  return (
    <section
      id="resort-gallery-section"
      className="py-10 sm:py-14 bg-[#FBF7F2] border-t border-[#1A1614]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Kamaraa Two-Line Header */}
        <div className="flex items-end justify-between mb-6 gap-4">
          <div>
            <p className="text-[13px] text-[#4A443E] font-normal">Snapshots from stays &amp; routes</p>
            <h2 className="text-[26px] sm:text-[30px] font-light tracking-[-0.03em] text-[#1A1614] leading-tight mt-0.5">
              Property &amp; travel gallery
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/stays"
              className="text-[13px] font-medium text-[#1A1614] hover:text-[#610D13] underline underline-offset-4 transition-colors hidden sm:inline"
            >
              View all stays
            </Link>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByStep("left", 320)}
                aria-label="Scroll left"
                className="w-[34px] h-[34px] rounded-[10px] border border-[#DED5C9] bg-[#FBF7F2] hover:border-[#1A1614]/40 flex items-center justify-center text-[#1A1614] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep("right", 320)}
                aria-label="Scroll right"
                className="w-[34px] h-[34px] rounded-[10px] border border-[#DED5C9] bg-[#FBF7F2] hover:border-[#1A1614]/40 flex items-center justify-center text-[#1A1614] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Continuous Scrollable Gallery Strip */}
        <div className="relative overflow-hidden">
          <div
            ref={scrollRef}
            {...carouselInteractionProps}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto pb-2 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 overscroll-x-contain"
          >
            {continuousGallery.map((item) => (
              <div
                key={item.uniqueKey}
                onClick={() => setSelectedItemIndex(item.originalIndex)}
                className="group flex-none w-[240px] sm:w-[270px] cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full rounded-[14px] overflow-hidden bg-[#E4DACC]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="280px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-104"
                  />
                </div>
                <div className="pt-2">
                  <p className="text-[14px] font-medium text-[#1A1614] line-clamp-1 group-hover:underline">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-[#4A443E] line-clamp-1">{item.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Mobile Button */}
        <div className="mt-4 sm:hidden">
          <Link
            href="/stays"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#610D13] underline underline-offset-4"
          >
            <span>View all properties</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedItemIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItemIndex(null)}
          className="fixed inset-0 z-50 bg-[#1A1614]/88 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#FBF7F2] rounded-[16px] overflow-hidden border border-[#E4DACC] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItemIndex(null)}
              aria-label="Close gallery view"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-[#1A1614]/75 hover:bg-[#1A1614] text-[#FBF7F2] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#E4DACC]">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="900px"
                className="object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#610D13]">
                  {activeItem.category} &middot; {activeItem.location}
                </p>
                <h3 className="text-lg font-medium text-[#1A1614] mt-0.5">{activeItem.title}</h3>
                <p className="text-xs text-[#4A443E] mt-1">{activeItem.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedItemIndex(
                      selectedItemIndex > 0 ? selectedItemIndex - 1 : GALLERY_ITEMS.length - 1
                    )
                  }
                  className="w-9 h-9 rounded-[10px] border border-[#DED5C9] flex items-center justify-center text-[#1A1614] hover:border-[#1A1614] cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedItemIndex(
                      selectedItemIndex < GALLERY_ITEMS.length - 1 ? selectedItemIndex + 1 : 0
                    )
                  }
                  className="w-9 h-9 rounded-[10px] border border-[#DED5C9] flex items-center justify-center text-[#1A1614] hover:border-[#1A1614] cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
