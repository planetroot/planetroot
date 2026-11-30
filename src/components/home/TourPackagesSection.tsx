"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, RotateCw, CheckCircle2 } from "lucide-react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { TourTag } from "@/components/common/TourTag";
import { TOUR_PACKAGES, type TourPackage } from "@/data/packages";
import { createWhatsAppUrl } from "@/config/site";

type FilterTab = "All" | "Domestic" | "International" | "Kerala" | "Honeymoon" | "Custom";

const TABS: { label: string; value: FilterTab }[] = [
  { label: "All Packages", value: "All" },
  { label: "Domestic Tours", value: "Domestic" },
  { label: "International Tours", value: "International" },
  { label: "Kerala Circuits", value: "Kerala" },
  { label: "Honeymoon Specials", value: "Honeymoon" },
  { label: "Custom Plans", value: "Custom" },
];

export default function TourPackagesSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [allPackages, setAllPackages] = useState<TourPackage[]>(TOUR_PACKAGES);
  const [flippedCardId, setFlippedCardId] = useState<string | null>(null);
  const { openEnquiryModal } = useEnquiryModal();

  useEffect(() => {
    fetch("/api/packages")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setAllPackages(data);
        }
      })
      .catch(() => {});
  }, []);

  const toggleFlip = (id: string) => {
    setFlippedCardId((prev) => (prev === id ? null : id));
  };

  const filtered = allPackages.filter((pkg) => {
    if (activeTab === "All") return pkg.featured;
    if (activeTab === "Domestic") return pkg.category === "Domestic" || pkg.category === "Kerala";
    if (activeTab === "Kerala") return pkg.category === "Kerala";
    if (activeTab === "International") return pkg.category === "International";
    if (activeTab === "Honeymoon") return pkg.category === "Honeymoon";
    if (activeTab === "Custom") return pkg.category === "Custom";
    return true;
  });

  const displayPackages = filtered.slice(0, 6);

  return (
    <section id="packages-section" className="py-20 sm:py-28 bg-[#fbfbf8] text-[#181d1a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-stone-500 mb-2">
            CURATED HOLIDAY PACKAGES
          </p>
          <h2 className="text-3xl sm:text-5xl font-sans font-light tracking-tight text-[#0f172a] leading-tight">
            Handcrafted <span className="font-semibold text-[#040d1a]">Tour Packages</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 font-light leading-relaxed">
            Hover over any package (or tap on mobile) to flip the card and reveal day-by-day itineraries and inclusions.
          </p>
        </div>

        {/* Nightingale-Style Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 mb-10 sm:mb-12 gap-2 no-scrollbar">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  setActiveTab(tab.value);
                  setFlippedCardId(null);
                }}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#040d1a] text-white shadow-md scale-102"
                    : "bg-white border border-stone-200/90 text-stone-600 hover:text-black hover:border-stone-400"
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Flip Card Grid (Nightingale Signature Architecture) */}
        {displayPackages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayPackages.map((pkg) => {
              const isFlipped = flippedCardId === pkg.id;
              const waUrl = createWhatsAppUrl(
                `Hello Planet Root Travels! I am interested in the "${pkg.title}" package (${pkg.destination}). Please share current availability and booking details.`
              );

              return (
                <div
                  key={pkg.id}
                  onClick={() => toggleFlip(pkg.id)}
                  className={`flip-card-lux w-full h-[460px] sm:h-[480px] cursor-pointer ${
                    isFlipped ? "flipped" : ""
                  }`}
                >
                  <div className="flip-card-lux-inner w-full h-full shadow-md rounded-2xl sm:rounded-3xl">
                    {/* ==================================================== */}
                    {/* FRONT OF CARD */}
                    {/* ==================================================== */}
                    <div className="flip-card-lux-front bg-white border border-stone-200/90 flex flex-col justify-between">
                      {/* Photo Header */}
                      <div className="relative h-[240px] sm:h-[250px] w-full overflow-hidden bg-slate-900 shrink-0">
                        <Image
                          src={pkg.heroImage}
                          alt={pkg.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                        {/* Distinct Category Tag */}
                        <div className="absolute top-3 left-3 z-10">
                          <TourTag category={pkg.category} size="sm" />
                        </div>

                        {/* Duration Pill */}
                        <div className="absolute top-3 right-3 z-10">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 text-white text-[10px] font-medium backdrop-blur-md">
                            <Clock className="w-3 h-3 text-stone-300" />
                            <span>{pkg.duration.split("/")[0].trim()}</span>
                          </span>
                        </div>

                        {/* Destination Bar */}
                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <p className="text-xs font-medium flex items-center gap-1 drop-shadow-md text-stone-200">
                            <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
                            <span className="truncate">{pkg.destination}</span>
                          </p>
                        </div>
                      </div>

                      {/* Front Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-base sm:text-lg font-sans font-semibold text-[#0f172a] leading-snug line-clamp-1 mb-1.5">
                            {pkg.title}
                          </h3>

                          <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-2 mb-3">
                            {pkg.overview}
                          </p>

                          {/* Quick Highlights */}
                          <div className="space-y-1 pt-1">
                            {pkg.highlights.slice(0, 2).map((h, i) => (
                              <div key={i} className="flex items-center gap-2 text-[11px] text-stone-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span className="truncate">{h}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Strip with Starting Price and Flip Hint */}
                        <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium block">
                              Starting Price
                            </span>
                            <span className="text-base font-bold text-[#0f172a]">
                              {pkg.startingPrice}
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#040d1a] bg-stone-100 px-3 py-1.5 rounded-full">
                            <span>Itinerary</span>
                            <RotateCw className="w-3 h-3 text-stone-600" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ==================================================== */}
                    {/* BACK OF CARD (Nightingale 3D Reveal) */}
                    {/* ==================================================== */}
                    <div className="flip-card-lux-back bg-[#040d1a] border border-stone-700/80 p-5 sm:p-6 flex flex-col justify-between text-white">
                      <div>
                        {/* Header */}
                        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                          <div>
                            <span className="text-[10px] font-semibold tracking-widest uppercase text-stone-400 block">
                              DAY-BY-DAY SCHEDULE
                            </span>
                            <h4 className="text-sm font-semibold text-white line-clamp-1">
                              {pkg.title}
                            </h4>
                          </div>

                          <span className="text-[11px] font-medium text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                            {pkg.duration}
                          </span>
                        </div>

                        {/* Scrollable Day-by-Day Itinerary */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="nightingale-scroll max-h-[220px] sm:max-h-[240px] overflow-y-auto space-y-2.5 pr-1.5"
                        >
                          {pkg.dayByDay && pkg.dayByDay.length > 0 ? (
                            pkg.dayByDay.map((day) => (
                              <div
                                key={day.day}
                                className="bg-white/5 rounded-xl p-2.5 border border-white/5 text-left"
                              >
                                <span className="text-[10px] font-bold text-amber-300 block uppercase tracking-wider">
                                  Day {day.day}: {day.title}
                                </span>
                                <p className="text-[11px] text-stone-300 font-light mt-0.5 leading-relaxed line-clamp-3">
                                  {day.description}
                                </p>
                              </div>
                            ))
                          ) : (
                            <div className="text-xs text-stone-400 py-4">
                              <p>{pkg.overview}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Back Bottom Actions */}
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="pt-3 border-t border-white/10"
                      >
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="text-xs text-stone-400">Rate from:</span>
                          <span className="text-sm font-bold text-white">{pkg.startingPrice}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            href={`/packages/${pkg.slug}`}
                            className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wide transition-colors"
                          >
                            <span>Full Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>

                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-stone-200 text-black text-xs font-semibold tracking-wide transition-colors shadow-sm"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 text-black" />
                            <span>Book Now</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
            <p className="text-stone-500 text-sm">No packages found in this category.</p>
            <button
              type="button"
              onClick={() => setActiveTab("All")}
              className="mt-3 text-xs font-semibold uppercase tracking-wider text-black underline cursor-pointer"
            >
              View All Packages
            </button>
          </div>
        )}

        {/* View All Packages CTA Strip */}
        <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#040d1a] hover:bg-black text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all shadow-lg cursor-pointer"
          >
            <span>View All {allPackages.length} Tour Packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => openEnquiryModal({ destination: "Custom Itinerary" })}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all cursor-pointer"
          >
            <span>Plan Custom Trip</span>
          </button>
        </div>
      </div>
    </section>
  );
}
