"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { DESTINATIONS, Destination } from "@/data/destinations";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { subscribeExpressSync } from "@/lib/express-sync";

// Fallback category label mapping
const DEST_LABELS: Record<string, string> = {
  wayanad: "Domestic • Resorts",
  munnar: "Domestic • Highlands",
  vagamon: "Domestic • Meadows",
  alleppey: "Domestic • Backwaters",
  thekkady: "Domestic • Nature Stays",
  kovalam: "Domestic • Beach Stays",
};

export default function DestinationsSection() {
  const [destinations, setDestinations] = useState<Destination[]>(DESTINATIONS);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const { openEnquiryModal } = useEnquiryModal();

  const fetchLatestDestinations = useCallback(() => {
    fetch("/api/destinations", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setDestinations(data);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchLatestDestinations();
    return subscribeExpressSync("destinations", fetchLatestDestinations);
  }, [fetchLatestDestinations]);

  const activeDestinations = destinations.filter((d) => d.featured !== false);
  const displayList = activeDestinations.length > 0 ? activeDestinations : destinations;

  // Seamless continuous infinite right scroll animation (mobile-safe integer accumulator)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || displayList.length === 0) return;

    let animId: number;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const delta = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!isHoveredRef.current && el) {
        // Fractional accumulator ensures integer-clamping mobile browsers still scroll smoothly
        carry += delta * 0.055;
        const step = Math.floor(carry);

        if (step >= 1) {
          carry -= step;
          el.scrollLeft += step;

          const firstChild = el.children[0] as HTMLElement | undefined;
          const secondSetChild = el.children[displayList.length] as HTMLElement | undefined;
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
  }, [displayList.length]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      isHoveredRef.current = true;
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(() => {
        isHoveredRef.current = false;
      }, 3000);
    }
  };

  // Tripled list for infinite continuous loop
  const continuousDestinations = [
    ...displayList.map((d) => ({ ...d, uniqueKey: `set1-${d.id}` })),
    ...displayList.map((d) => ({ ...d, uniqueKey: `set2-${d.id}` })),
    ...displayList.map((d) => ({ ...d, uniqueKey: `set3-${d.id}` })),
  ];

  if (displayList.length === 0) return null;

  return (
    <section id="destinations-section" className="py-16 sm:py-20 bg-[#fdfcf8] relative reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-500 mb-1">
              DISCOVER INSPIRING PLACES
            </p>
            <h2 className="text-3xl sm:text-4xl font-sans font-light text-[#0f172a] tracking-tight">
              Popular <span className="font-semibold text-[#040d1a]">Destinations</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-stone-600 font-light">
              Experience handpicked destinations across South India, the Himalayas, and international getaways
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => openEnquiryModal({ destination: "Popular Destinations" })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-300 text-stone-700 hover:border-black hover:text-black text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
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

          {/* Smooth Continuous Scrollable Destination Cards Row */}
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
            className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 overscroll-x-contain"
          >
            {continuousDestinations.map((dest) => {
              const label = dest.categoryLabel || DEST_LABELS[dest.slug] || "Resorts";
              return (
                <div
                  key={dest.uniqueKey}
                  onClick={() => openEnquiryModal({ destination: dest.name })}
                  className="group relative shrink-0 w-[200px] sm:w-[220px] aspect-3/4 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <Image
                    src={dest.heroImage}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 220px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />

                  {/* Gradient Overlay for Readable White Text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Bottom Text Matching Reference Image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-base sm:text-lg font-bold leading-tight drop-shadow-sm">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-stone-200/90 font-light mt-0.5">
                      {label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
