"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DESTINATIONS, Destination } from "@/data/destinations";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { subscribeExpressSync } from "@/lib/express-sync";

const DEST_LABELS: Record<string, string> = {
  kerala: "Backwaters & Hills",
  goa: "Coastal Villas",
  dubai: "Skyline Luxury",
  kashmir: "Valleys & Lakes",
  manali: "Alpine Peaks",
  rajasthan: "Heritage Palaces",
  maldives: "Overwater Villas",
  bali: "Tropical Villas",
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
        carry += delta * 0.042;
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
      scrollRef.current.scrollBy({
        left: direction === "left" ? -260 : 260,
        behavior: "smooth",
      });
      setTimeout(() => {
        isHoveredRef.current = false;
      }, 3000);
    }
  };

  const continuousDestinations = [
    ...displayList.map((d) => ({ ...d, uniqueKey: `set1-${d.id}` })),
    ...displayList.map((d) => ({ ...d, uniqueKey: `set2-${d.id}` })),
    ...displayList.map((d) => ({ ...d, uniqueKey: `set3-${d.id}` })),
  ];

  if (displayList.length === 0) return null;

  return (
    <section id="destinations-section" className="py-10 sm:py-14 bg-[#FBF7F2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Kamaraa Two-Line Header */}
        <div className="flex items-end justify-between mb-6 gap-4">
          <div>
            <p className="text-[13px] text-[#4A443E] font-normal">Popular right now</p>
            <h2 className="text-[26px] sm:text-[30px] font-light tracking-[-0.03em] text-[#1A1614] leading-tight mt-0.5">
              Holiday destinations
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              aria-label="Scroll left"
              className="w-[34px] h-[34px] rounded-[10px] border border-[#DED5C9] bg-[#FBF7F2] hover:border-[#1A1614]/40 flex items-center justify-center text-[#1A1614] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              aria-label="Scroll right"
              className="w-[34px] h-[34px] rounded-[10px] border border-[#DED5C9] bg-[#FBF7F2] hover:border-[#1A1614]/40 flex items-center justify-center text-[#1A1614] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Portrait 4:5 Destination Cards Carousel */}
        <div className="relative overflow-hidden">
          <div
            ref={scrollRef}
            onMouseEnter={() => (isHoveredRef.current = true)}
            onMouseLeave={() => (isHoveredRef.current = false)}
            onTouchStart={() => (isHoveredRef.current = true)}
            onTouchEnd={() => setTimeout(() => (isHoveredRef.current = false), 2500)}
            onTouchCancel={() => setTimeout(() => (isHoveredRef.current = false), 2000)}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto pb-2 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 overscroll-x-contain"
          >
            {continuousDestinations.map((dest) => {
              const subtitle =
                DEST_LABELS[dest.slug] ||
                (dest.categoryLabel ? dest.categoryLabel.split("•").pop()?.trim() : "Curated stays");
              const eyebrow = (dest.country || "INDIA").split(",").pop()?.trim().toUpperCase() || "INDIA";

              return (
                <div
                  key={dest.uniqueKey}
                  onClick={() => openEnquiryModal({ destination: dest.name })}
                  className="group relative shrink-0 w-[178px] sm:w-[202px] lg:w-[214px] aspect-[4/5] rounded-[14px] overflow-hidden cursor-pointer bg-[#E4DACC]"
                >
                  <Image
                    src={dest.heroImage}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 768px) 48vw, 220px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(20,16,14,0.34) 0%, rgba(20,16,14,0.06) 40%, rgba(20,16,14,0.82) 100%)",
                    }}
                  />

                  <div className="absolute top-3.5 left-3.5 right-3.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FBF7F2]/85">
                      {eyebrow}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-[#FBF7F2]">
                    <h3 className="text-[22px] sm:text-[26px] font-light tracking-[-0.03em] leading-none">
                      {dest.name}
                    </h3>
                    <p className="text-[12px] text-[#FBF7F2]/80 font-normal mt-1.5 truncate">
                      {subtitle}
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
