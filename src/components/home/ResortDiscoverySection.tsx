"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, X, Check, FileText } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { TourTag } from "@/components/common/TourTag";
import { RESORTS, Resort } from "@/data/resorts";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { createWhatsAppUrl } from "@/config/site";

export default function ResortDiscoverySection() {
  const [resorts, setResorts] = useState<Resort[]>(RESORTS);
  const [showAll, setShowAll] = useState(false);
  const [selectedResort, setSelectedResort] = useState<Resort | null>(null);
  const { openEnquiryModal } = useEnquiryModal();

  useEffect(() => {
    fetch("/api/resorts")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setResorts(data);
        }
      })
      .catch((err) => {
        // Silently keep default RESORTS if fetch fails
      });
  }, []);

  const displayResorts = showAll ? resorts : resorts.slice(0, 3);

  return (
    <section id="featured-resorts-section" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-500 mb-1">
              VERIFIED LUXURY STAYS
            </p>
            <h2 className="text-3xl sm:text-4xl font-sans font-light text-[#0f172a] tracking-tight">
              Featured <span className="font-semibold text-[#040d1a]">Resorts &amp; Villas</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-stone-600 font-light">
              Personally inspected private pool villas, tea bungalows, and lakefront stays across Kerala
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-stone-300 text-stone-800 hover:border-black hover:bg-[#040d1a] hover:text-white text-xs font-semibold tracking-wider transition-all cursor-pointer"
            >
              <span>{showAll ? "Show Top Stays" : "View All Resorts"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Featured Resort Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayResorts.map((resort) => {
            const waUrl = createWhatsAppUrl(
              `Hello Planet Root Travels! I would like to check availability and rates for "${resort.name}" (${resort.destination}).`
            );

            return (
              <article
                key={resort.id}
                className="group bg-white border border-stone-200/90 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div
                  onClick={() => setSelectedResort(resort)}
                  className="block cursor-pointer"
                >
                  {/* Resort Photograph */}
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-900">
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

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-xs font-medium flex items-center gap-1 drop-shadow-md text-stone-200">
                        <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
                        <span className="truncate">{resort.destination}</span>
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6 pb-2">
                    <h3 className="text-lg sm:text-xl font-sans font-semibold text-[#0f172a] group-hover:text-black transition-colors leading-snug line-clamp-1 mb-1.5">
                      {resort.name}
                    </h3>

                    <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-2 mb-3">
                      {resort.tagline || resort.description}
                    </p>

                    {/* Verified Amenities */}
                    {resort.verifiedAmenities && resort.verifiedAmenities.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {resort.verifiedAmenities.slice(0, 3).map((amenity, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] text-stone-600 bg-stone-100 px-2 py-0.5 rounded-md flex items-center gap-1 font-medium"
                          >
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>{amenity}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Price & Dual Actions */}
                <div className="p-5 sm:p-6 pt-3 border-t border-stone-100 mt-2">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium block">
                        Direct Partner Rate
                      </span>
                      <p className="text-sm sm:text-base font-bold text-[#0f172a]">
                        {resort.pricePerNight}
                      </p>
                    </div>
                    <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                      Best Price
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedResort(resort)}
                      className="w-full inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-stone-300 hover:border-black text-stone-800 hover:text-black text-xs font-semibold tracking-wide transition-all cursor-pointer"
                    >
                      <span>Quick View</span>
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#040d1a] hover:bg-black text-white text-xs font-semibold tracking-wide transition-all shadow-sm cursor-pointer"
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
      </div>

      {/* ======================================================== */}
      {/* IN-PAGE RESORT DETAILS MODAL (Keeps user on single page) */}
      {/* ======================================================== */}
      {selectedResort && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedResort(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200"
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedResort(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer transition-all"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Hero Image */}
            <div className="relative aspect-16/9 w-full bg-stone-100">
              <Image
                src={selectedResort.heroImage}
                alt={selectedResort.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-[#0a291e] rounded-sm text-[#dfcaa2]">
                  {selectedResort.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-normal text-white mt-2">
                  {selectedResort.name}
                </h3>
                <p className="text-xs text-stone-200 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#c9a84c]" />
                  <span>{selectedResort.destination}</span>
                </p>
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Pricing & Tagline */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">Starting Rate</p>
                  <p className="text-2xl font-bold text-[#18221d]">{selectedResort.pricePerNight}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedResort.brochurePdf && (
                    <a
                      href={selectedResort.brochurePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-stone-50 text-[#0a291e] border border-[#0a291e]/30 text-xs font-semibold tracking-wider transition-all shadow-xs"
                    >
                      <FileText className="w-4 h-4 text-[#c5a059]" />
                      <span>Brochure (PDF)</span>
                    </a>
                  )}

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
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c5a059] hover:bg-[#dfcaa2] text-[#061d15] text-xs font-semibold tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#061d15]" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-stone-800 mb-2">
                  Property Details
                </h4>
                <p className="text-sm text-stone-600 font-light leading-relaxed">
                  {selectedResort.longDescription || selectedResort.description}
                </p>
              </div>

              {/* Verified Amenities */}
              {selectedResort.verifiedAmenities && selectedResort.verifiedAmenities.length > 0 && (
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-semibold text-stone-800 mb-3">
                    Verified Amenities & Experiences
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {selectedResort.verifiedAmenities.map((amenity, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-200/60 text-xs text-stone-700 font-medium"
                      >
                        <Check className="w-3.5 h-3.5 text-[#0e3826] shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Photo Thumbnails */}
              {selectedResort.galleryImages && selectedResort.galleryImages.length > 1 && (
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-semibold text-stone-800 mb-3">
                    Resort Photography
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedResort.galleryImages.slice(0, 4).map((img, i) => (
                      <div key={i} className="relative aspect-4/3 rounded-lg overflow-hidden bg-stone-100 border border-stone-200">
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

              {/* Room Categories */}
              {selectedResort.villas && selectedResort.villas.length > 0 && (
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-semibold text-stone-800 mb-3">
                    Available Villas & Suites
                  </h4>
                  <div className="space-y-3">
                    {selectedResort.villas.map((villa) => (
                      <div
                        key={villa.id}
                        className="p-4 rounded-xl border border-stone-200 bg-stone-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                      >
                        <div>
                          <p className="text-sm font-bold text-stone-900">{villa.name}</p>
                          <p className="text-xs text-stone-500 mt-0.5">{villa.view} • {villa.size}</p>
                        </div>
                        {villa.priceIndication && (
                          <span className="text-xs font-semibold text-[#0e3826] bg-white px-3 py-1 rounded-full border border-stone-200">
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
