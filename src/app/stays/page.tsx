"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Check, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { TourTag } from "@/components/common/TourTag";
import { RESORTS, Resort } from "@/data/resorts";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { createWhatsAppUrl } from "@/config/site";
import { subscribeExpressSync } from "@/lib/express-sync";

const CATEGORIES = [
  "All Stays",
  "Private Pool Villa",
  "Heritage Backwater Villa",
  "Tea Estate Bungalow",
  "Rainforest Treehouse",
  "Mountain Chalet",
  "Beachfront Stay",
  "Luxury Resort",
  "Budget Resort",
];

export default function StaysPage() {
  const [resorts, setResorts] = useState<Resort[]>(RESORTS);
  const [selectedCategory, setSelectedCategory] = useState("All Stays");
  const { openEnquiryModal } = useEnquiryModal();

  const fetchLatestResorts = useCallback(() => {
    fetch("/api/resorts", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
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

  const filteredResorts =
    selectedCategory === "All Stays"
      ? resorts
      : resorts.filter((r) => r.category === selectedCategory);

  return (
    <div className="pt-10 sm:pt-14 pb-20 bg-[#FBF7F2] min-h-screen text-[#1A1614]">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-500 mb-2">
            HANDPICKED RESORTS &amp; VILLAS
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-[#1A1614]">
            Verified Resorts &amp; <span className="font-semibold text-[#110D0E]">Pool Villas</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-600 font-light leading-relaxed max-w-2xl mx-auto">
            Explore verified private pool villas, colonial tea bungalows, and lakefront stays across Kerala. Enquire directly on WhatsApp for real-time rates and availability.
          </p>
        </div>
      </section>

      {/* Category Filter Chips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 gap-2 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 sm:px-5 py-2.5 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#110D0E] text-white shadow-md scale-102"
                  : "bg-white text-stone-600 hover:text-black hover:border-stone-400 border border-stone-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Resorts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredResorts.map((resort) => {
            const waUrl = createWhatsAppUrl(
              `Hello PlanRoot Travels! I would like to check availability and rates for "${resort.name}" (${resort.destination}).`
            );

            return (
              <article
                key={resort.id}
                className="group bg-white border border-stone-200/90 flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div>
                  {/* Resort Photograph */}
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-[#161112]">
                    <Image
                      src={resort.heroImage}
                      alt={resort.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                    {/* Distinct Resort & Villa Tag */}
                    <div className="absolute top-3 left-3 z-10">
                      <TourTag category={resort.category || "Resort"} size="sm" />
                    </div>

                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-white font-medium">
                        Verified
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-xs font-medium flex items-center gap-1 drop-shadow-md text-stone-200">
                        <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
                        <span>{resort.destination}</span>
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-sans font-semibold text-[#1A1614] group-hover:text-black transition-colors leading-snug line-clamp-1 mb-2">
                      <Link href={`/stays/${resort.slug}`}>{resort.name}</Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed line-clamp-2 mb-4">
                      {resort.tagline || resort.description}
                    </p>

                    {/* Verified Amenities */}
                    {resort.verifiedAmenities && resort.verifiedAmenities.length > 0 && (
                      <div className="pt-3 border-t border-stone-100 flex flex-wrap gap-1.5">
                        {resort.verifiedAmenities.slice(0, 3).map((amenity, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] text-stone-700 bg-stone-100 px-2 py-0.5 rounded-md flex items-center gap-1 font-medium"
                          >
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>{amenity}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing & Actions Strip */}
                <div className="p-5 sm:p-6 pt-0 border-t border-stone-100 mt-2">
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium block">
                        Direct Partner Rate
                      </span>
                      <p className="text-sm sm:text-base font-bold text-[#1A1614]">
                        {resort.pricePerNight}
                      </p>
                    </div>
                    <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                      Best Price
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <Link
                      href={`/stays/${resort.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-stone-300 hover:border-black text-stone-800 hover:text-black text-xs font-semibold tracking-wider transition-all"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#110D0E] hover:bg-black text-white text-xs font-semibold tracking-wider transition-all shadow-xs cursor-pointer"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Direct Assistance Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="bg-[#110D0E] text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/10">
          <div className="max-w-xl text-center sm:text-left">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-400 block mb-2">
              Looking for a Specific Resort or Pool Villa?
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans font-light text-white">
              Let Us Verify Real-Time Availability
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Tell us your travel dates, preferred location, and budget. Our team coordinates directly with property owners to confirm availability and partner rates.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEnquiryModal({ destination: "Anywhere in Kerala" })}
            className="px-7 py-3.5 bg-white text-black hover:bg-stone-200 font-semibold text-xs sm:text-sm uppercase tracking-wider rounded-full transition-all shadow-md whitespace-nowrap cursor-pointer flex items-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 text-black" />
            <span>Enquire on WhatsApp</span>
          </button>
        </div>
      </section>
    </div>
  );
}
