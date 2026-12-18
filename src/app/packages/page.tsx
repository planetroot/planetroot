"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { TOUR_PACKAGES, type TourPackage } from "@/data/packages";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { TourTag } from "@/components/common/TourTag";
import { createWhatsAppUrl } from "@/config/site";
import { subscribeExpressSync } from "@/lib/express-sync";

type FilterTab = "All" | "Domestic" | "International" | "Kerala" | "Honeymoon" | "Custom";

const TABS: { label: string; value: FilterTab }[] = [
  { label: "All Packages", value: "All" },
  { label: "Domestic Tours", value: "Domestic" },
  { label: "International Tours", value: "International" },
  { label: "Kerala Circuits", value: "Kerala" },
  { label: "Honeymoon Specials", value: "Honeymoon" },
  { label: "Custom Plans", value: "Custom" },
];

export default function PackagesPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [packages, setPackages] = useState<TourPackage[]>(TOUR_PACKAGES);
  const { openEnquiryModal } = useEnquiryModal();

  const fetchLatestPackages = useCallback(() => {
    fetch("/api/packages", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setPackages(data);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchLatestPackages();
    return subscribeExpressSync("packages", fetchLatestPackages);
  }, [fetchLatestPackages]);

  const filteredPackages = packages.filter((pkg) => {
    if (activeTab === "All") return true;
    if (activeTab === "Domestic") return pkg.category === "Domestic" || pkg.category === "Kerala";
    if (activeTab === "Kerala") return pkg.category === "Kerala";
    if (activeTab === "International") return pkg.category === "International";
    if (activeTab === "Honeymoon") return pkg.category === "Honeymoon";
    if (activeTab === "Custom") return pkg.category === "Custom";
    return true;
  });

  return (
    <div className="bg-[#F2EDE6] min-h-screen pt-10 sm:pt-14 pb-20 text-[#1A1614]">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-500 mb-2">
            CURATED HOLIDAY ITINERARIES
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-[#1A1614]">
            Curated <span className="font-semibold text-[#110D0E]">Tour Packages</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-600 font-light leading-relaxed max-w-2xl mx-auto">
            Explore verified international escapes, domestic mountain &amp; backwater circuits, and bespoke honeymoon travel plans with direct WhatsApp assistance.
          </p>
        </div>
      </section>

      {/* Nightingale-Style Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 gap-2 no-scrollbar">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#110D0E] text-white shadow-md scale-102"
                    : "bg-white text-stone-600 hover:text-black hover:border-stone-400 border border-stone-200"
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Package Cards Grid with Distinct Tour Tags */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPackages.map((pkg) => {
            const waUrl = createWhatsAppUrl(
              `Hello PlanRoot Travels! I am interested in booking "${pkg.title}" (${pkg.destination}). Please share available dates and inclusions.`
            );

            return (
              <article
                key={pkg.id}
                className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200/90 flex flex-col justify-between"
              >
                <div>
                  {/* Hero Image */}
                  <div className="relative aspect-16/10 overflow-hidden bg-[#161112]">
                    <Image
                      src={pkg.heroImage}
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Distinct Tour Tag (Domestic vs International vs Honeymoon) */}
                    <div className="absolute top-3 left-3 z-10">
                      <TourTag category={pkg.category} size="sm" />
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute top-3 right-3 z-10 bg-black/60 backdrop-blur-md text-white text-[11px] font-medium px-3 py-1 rounded-full flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-stone-300" />
                      <span>{pkg.duration}</span>
                    </div>

                    {/* Destination Overlay */}
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-xs text-stone-200 flex items-center gap-1 drop-shadow-md">
                        <MapPin className="w-3.5 h-3.5 text-white" />
                        <span>{pkg.destination}</span>
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-sans font-semibold text-[#1A1614] leading-snug group-hover:text-black transition-colors mb-2 line-clamp-1">
                      {pkg.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed line-clamp-3 mb-4">
                      {pkg.overview}
                    </p>

                    {/* Inclusions Highlights */}
                    <div className="pt-3 border-t border-stone-100 space-y-1.5 mb-2">
                      {pkg.highlights.slice(0, 2).map((highlight, idx) => (
                        <div key={idx} className="text-xs text-stone-700 flex items-center gap-2 font-normal">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price & Actions Strip */}
                <div className="p-5 sm:p-6 pt-0 border-t border-stone-100 mt-2">
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">
                        Starting Price
                      </span>
                      <span className="text-base sm:text-lg font-bold text-[#1A1614]">
                        {pkg.startingPrice}
                      </span>
                    </div>

                    <span className="text-xs text-stone-500 font-light">
                      {pkg.duration.includes("/") ? pkg.duration.split("/")[1] : "Per Person"}
                    </span>
                  </div>

                  {/* Dual Action Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-stone-300 hover:border-black text-stone-800 hover:text-black text-xs font-semibold tracking-wider transition-all"
                    >
                      <span>Itinerary</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#110D0E] hover:bg-black text-white text-xs font-semibold tracking-wider transition-all shadow-xs cursor-pointer"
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
      </section>

      {/* Bottom Custom Planning Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="bg-[#110D0E] text-white p-8 sm:p-12 rounded-3xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/10">
          <div className="max-w-xl text-center sm:text-left">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-400 block mb-2">
              Looking for a Customized Itinerary?
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans font-light text-white">
              Craft Your Dream Trip Directly on WhatsApp
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Have specific travel dates, honeymoon preferences, multi-city flights, or family requirements? Chat directly with our senior travel specialists.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEnquiryModal({ destination: "Custom Itinerary" })}
            className="px-7 py-3.5 bg-white text-black hover:bg-stone-200 font-semibold text-xs sm:text-sm uppercase tracking-wider rounded-full transition-all shadow-md whitespace-nowrap cursor-pointer flex items-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 text-black" />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      </section>
    </div>
  );
}
