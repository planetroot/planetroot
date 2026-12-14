"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin, X, Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { RESORTS, Resort } from "@/data/resorts";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { createWhatsAppUrl } from "@/config/site";
import { subscribeExpressSync } from "@/lib/express-sync";

export default function ResortDiscoverySection() {
  const [resorts, setResorts] = useState<Resort[]>(RESORTS);
  const [selectedResort, setSelectedResort] = useState<Resort | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const { openEnquiryModal } = useEnquiryModal();

  const fetchLatestResorts = useCallback(() => {
    fetch("/api/resorts", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setResorts(data);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchLatestResorts();
    return subscribeExpressSync("resorts", fetchLatestResorts);
  }, [fetchLatestResorts]);

  const featuredResorts = resorts.filter((r) => r.featured !== false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || featuredResorts.length === 0) return;

    let animId: number;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const delta = Math.min(now - lastTime, 50);
      lastTime = now;

      if (!isHoveredRef.current && el) {
        carry += delta * 0.04;
        const step = Math.floor(carry);

        if (step >= 1) {
          carry -= step;
          el.scrollLeft += step;

          const firstChild = el.children[0] as HTMLElement | undefined;
          const secondSetChild = el.children[featuredResorts.length] as HTMLElement | undefined;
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
  }, [featuredResorts]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      isHoveredRef.current = true;
      const firstCard = scrollRef.current.firstElementChild as HTMLElement | null;
      const scrollAmount = firstCard ? firstCard.offsetWidth + 20 : 280;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(() => {
        isHoveredRef.current = false;
      }, 3000);
    }
  };

  if (featuredResorts.length === 0) return null;

  const continuousResorts = [
    ...featuredResorts.map((r, i) => ({ ...r, uniqueCardKey: `s1-${r.id}-${i}` })),
    ...featuredResorts.map((r, i) => ({ ...r, uniqueCardKey: `s2-${r.id}-${i}` })),
    ...featuredResorts.map((r, i) => ({ ...r, uniqueCardKey: `s3-${r.id}-${i}` })),
  ];

  return (
    <section
      id="featured-resorts-section"
      className="py-10 sm:py-14 bg-[#FBF7F2] border-t border-[#1A1614]/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Kamaraa Two-Line Section Header */}
        <div className="flex items-end justify-between mb-6 gap-4">
          <div>
            <p className="text-[13px] text-[#4A443E] font-normal">Personally inspected stays</p>
            <h2 className="text-[26px] sm:text-[30px] font-light tracking-[-0.03em] text-[#1A1614] leading-tight mt-0.5">
              Featured resorts &amp; villas
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/stays"
              className="text-[13px] font-medium text-[#1A1614] hover:text-[#610D13] underline underline-offset-4 transition-colors hidden sm:inline"
            >
              View all
            </Link>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                className="w-[34px] h-[34px] rounded-[10px] border border-[#DED5C9] bg-[#FBF7F2] hover:border-[#1A1614]/40 flex items-center justify-center text-[#1A1614] transition-colors cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                className="w-[34px] h-[34px] rounded-[10px] border border-[#DED5C9] bg-[#FBF7F2] hover:border-[#1A1614]/40 flex items-center justify-center text-[#1A1614] transition-colors cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Kamaraa Stay Cards Row */}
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
            {continuousResorts.map((resort) => {
              const waUrl = createWhatsAppUrl(
                `Hello PlanRoot Travels! I would like to check availability and rates for "${resort.name}" (${resort.destination}).`
              );

              return (
                <article
                  key={resort.uniqueCardKey}
                  onClick={() => setSelectedResort(resort)}
                  className="group flex-none w-[235px] sm:w-[252px] cursor-pointer"
                >
                  {/* 20:19 Rounded Photo Container */}
                  <div className="relative aspect-[20/19] w-full rounded-[14px] overflow-hidden bg-[#E4DACC]">
                    <Image
                      src={resort.heroImage}
                      alt={resort.name}
                      fill
                      sizes="260px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-104"
                    />
                    <span className="absolute top-2.5 left-2.5 z-10 rounded-[7px] bg-[#FBF7F2]/94 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#610D13]">
                      {resort.category || "Resort"}
                    </span>
                  </div>

                  {/* Clean Metadata directly on paper */}
                  <div className="pt-2.5">
                    <h3 className="text-[15px] font-medium text-[#1A1614] group-hover:underline underline-offset-2 leading-snug line-clamp-1">
                      {resort.name}
                    </h3>
                    <p className="text-[13px] text-[#4A443E] line-clamp-1 mt-0.5">
                      {resort.destination}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <span className="text-[13px] font-medium text-[#1A1614]">
                        {resort.pricePerNight || "Price on request"}
                      </span>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[12px] font-semibold text-[#610D13] hover:underline shrink-0"
                      >
                        Enquire &rarr;
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Resort Details Modal */}
      {selectedResort && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedResort(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1614]/75 backdrop-blur-xs overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#FBF7F2] rounded-[16px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E4DACC]"
          >
            <button
              onClick={() => setSelectedResort(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#1A1614]/70 hover:bg-[#1A1614] text-[#FBF7F2] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close details"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-16/9 w-full bg-[#E4DACC]">
              <Image
                src={selectedResort.heroImage}
                alt={selectedResort.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FBF7F2]">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 bg-[#FBF7F2] rounded-[7px] text-[#610D13]">
                  {selectedResort.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-light tracking-[-0.025em] text-[#FBF7F2] mt-2">
                  {selectedResort.name}
                </h3>
                <p className="text-xs text-[#FBF7F2]/85 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedResort.destination}</span>
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4DACC]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B635B] font-semibold">
                    Starting rate
                  </p>
                  <p className="text-2xl font-medium text-[#1A1614]">{selectedResort.pricePerNight}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const resortToEnquire = selectedResort;
                    setSelectedResort(null);
                    openEnquiryModal({
                      destination: resortToEnquire.destination,
                      resortOrProperty: resortToEnquire.name,
                      stayType: resortToEnquire.category,
                    });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#610D13] hover:bg-[#7E141C] text-[#FBF7F2] text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>

              <div>
                <h4 className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#1A1614] mb-2">
                  About the property
                </h4>
                <p className="text-[14px] text-[#4A443E] leading-relaxed">
                  {selectedResort.longDescription || selectedResort.description}
                </p>
              </div>

              {selectedResort.verifiedAmenities && selectedResort.verifiedAmenities.length > 0 && (
                <div>
                  <h4 className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#1A1614] mb-3">
                    Amenities
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {selectedResort.verifiedAmenities.map((amenity, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 p-2.5 rounded-[10px] bg-[#FFFDFA] border border-[#E4DACC] text-xs text-[#1A1614]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#610D13] shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedResort.galleryImages && selectedResort.galleryImages.length > 1 && (
                <div>
                  <h4 className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#1A1614] mb-3">
                    Photos
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedResort.galleryImages.slice(0, 4).map((img, i) => (
                      <div key={i} className="relative aspect-4/3 rounded-[10px] overflow-hidden bg-[#E4DACC]">
                        <Image
                          src={img}
                          alt={`${selectedResort.name} photo ${i + 1}`}
                          fill
                          sizes="(max-width: 768px) 50vw, 200px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedResort.villas && selectedResort.villas.length > 0 && (
                <div>
                  <h4 className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#1A1614] mb-3">
                    Room &amp; villa categories
                  </h4>
                  <div className="space-y-2.5">
                    {selectedResort.villas.map((villa) => (
                      <div
                        key={villa.id}
                        className="p-3.5 rounded-[12px] border border-[#E4DACC] bg-[#FFFDFA] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#1A1614]">{villa.name}</p>
                          <p className="text-xs text-[#4A443E] mt-0.5">
                            {villa.view} &middot; {villa.size}
                          </p>
                        </div>
                        {villa.priceIndication && (
                          <span className="text-xs font-semibold text-[#610D13] bg-[#F2EDE6] px-3 py-1 rounded-[8px]">
                            {villa.priceIndication}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
