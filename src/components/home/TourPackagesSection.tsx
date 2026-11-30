"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Calendar, CheckCircle2 } from "lucide-react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { TourTag } from "@/components/common/TourTag";
import { TOUR_PACKAGES, type TourPackage } from "@/data/packages";
import { createWhatsAppUrl } from "@/config/site";

type FilterTab = "All" | "Domestic" | "International" | "Kerala" | "Honeymoon" | "Custom";

const TABS: { label: string; value: FilterTab; tagType?: string }[] = [
  { label: "All Packages", value: "All" },
  { label: "Domestic Tours", value: "Domestic", tagType: "domestic" },
  { label: "International Tours", value: "International", tagType: "international" },
  { label: "Kerala Circuits", value: "Kerala", tagType: "domestic" },
  { label: "Honeymoon Specials", value: "Honeymoon", tagType: "honeymoon" },
  { label: "Custom Itineraries", value: "Custom" },
];

export default function TourPackagesSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [allPackages, setAllPackages] = useState<TourPackage[]>(TOUR_PACKAGES);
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

  // Filter logic: "Domestic" includes both "Domestic" and "Kerala"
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
    <section id="packages-section" className="py-20 sm:py-28 bg-[#fbfbf8] text-[#181d1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching Nightingale Holidays clean typography */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-stone-500 mb-2">
            CURATED HOLIDAY PACKAGES
          </p>
          <h2 className="text-3xl sm:text-5xl font-sans font-light tracking-tight text-[#0f172a] leading-tight">
            Handcrafted <span className="font-semibold text-[#040d1a]">Tour Packages</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 font-light leading-relaxed">
            Transparent pricing, confirmed quality accommodations, and dedicated private vehicles. Filter by Domestic or International journeys below.
          </p>
        </div>

        {/* Nightingale-Style Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 mb-10 gap-2 no-scrollbar">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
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

        {/* Packages Grid with Distinct Tour Tags */}
        {displayPackages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {displayPackages.map((pkg) => {
              const waUrl = createWhatsAppUrl(
                `Hello Planet Root Travels! I am interested in the "${pkg.title}" package (${pkg.destination}). Please share the day-by-day itinerary and current rates.`
              );

              return (
                <article
                  key={pkg.id}
                  className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-stone-200/80 flex flex-col justify-between"
                >
                  <div>
                    {/* Hero Photograph with Badges */}
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-900">
                      <Image
                        src={pkg.heroImage}
                        alt={pkg.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                      {/* Distinct Tour Tag (Domestic vs International vs Honeymoon) */}
                      <div className="absolute top-3 left-3 z-10">
                        <TourTag category={pkg.category} size="sm" />
                      </div>

                      {/* Duration Badge */}
                      <div className="absolute top-3 right-3 z-10">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 text-white text-[10px] font-medium backdrop-blur-md">
                          <Clock className="w-3 h-3 text-stone-300" />
                          <span>{pkg.duration.split("/")[0].trim()}</span>
                        </span>
                      </div>

                      {/* Destination Overlay */}
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <p className="text-xs font-medium flex items-center gap-1 drop-shadow-md text-stone-200">
                          <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
                          <span className="truncate">{pkg.destination}</span>
                        </p>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-sans font-semibold text-[#0f172a] leading-tight group-hover:text-black transition-colors mb-2 line-clamp-1">
                        {pkg.title}
                      </h3>

                      <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-2 mb-4">
                        {pkg.overview}
                      </p>

                      {/* Key Inclusions / Highlights */}
                      <div className="pt-3 border-t border-stone-100 space-y-1.5 mb-2">
                        {pkg.highlights.slice(0, 2).map((h, i) => (
                          <div key={i} className="flex items-center gap-2 text-[11px] text-stone-700 font-normal">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Price & Actions Strip */}
                  <div className="p-5 sm:p-6 pt-0 border-t border-stone-100 mt-2">
                    <div className="flex items-center justify-between py-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium block">
                          Starting From
                        </span>
                        <span className="text-base sm:text-lg font-bold text-[#0f172a]">
                          {pkg.startingPrice}
                        </span>
                      </div>

                      <span className="text-[11px] text-stone-500 font-light">
                        {pkg.duration.includes("/") ? pkg.duration.split("/")[1] : "Per Person"}
                      </span>
                    </div>

                    {/* Dual Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <Link
                        href={`/packages/${pkg.slug}`}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-stone-300 hover:border-black text-stone-800 hover:text-black text-xs font-semibold tracking-wide transition-all"
                      >
                        <span>Itinerary</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#040d1a] hover:bg-black text-white text-xs font-semibold tracking-wide transition-all shadow-sm cursor-pointer"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>Book</span>
                      </a>
                    </div>
                  </div>
                </article>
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
