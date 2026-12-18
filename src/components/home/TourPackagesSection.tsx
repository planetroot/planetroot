"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X, Check, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { TOUR_PACKAGES, TourPackage } from "@/data/packages";
import { createWhatsAppUrl } from "@/config/site";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { subscribeExpressSync } from "@/lib/express-sync";

const TABS: { label: string; value: string }[] = [
  { label: "All trips", value: "All" },
  { label: "International", value: "International" },
  { label: "Domestic", value: "Domestic" },
  { label: "Kerala", value: "Kerala" },
  { label: "Honeymoon", value: "Honeymoon" },
  { label: "Custom", value: "Custom" },
];

export default function TourPackagesSection() {
  const [allPackages, setAllPackages] = useState<TourPackage[]>(TOUR_PACKAGES);
  const [activeTab, setActiveTab] = useState("All");
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  const { openEnquiryModal } = useEnquiryModal();

  const fetchLatestPackages = useCallback(() => {
    fetch("/api/packages", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setAllPackages(data);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchLatestPackages();
    return subscribeExpressSync("packages", fetchLatestPackages);
  }, [fetchLatestPackages]);

  const filtered =
    activeTab === "All"
      ? allPackages
      : allPackages.filter((pkg) => pkg.category === activeTab);

  const displayPackages = filtered.slice(0, 6);

  return (
    <section
      id="packages-section"
      className="py-12 sm:py-16 bg-[#F2EDE6] text-[#1A1614] border-t border-[#1A1614]/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Kamaraa Two-Line Header + Right Link */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <div>
            <p className="text-[13px] text-[#4A443E] font-normal">Ideas for your next trip</p>
            <h2 className="text-[26px] sm:text-[30px] font-light tracking-[-0.03em] text-[#1A1614] leading-tight mt-0.5">
              Curated tour packages
            </h2>
          </div>

          <Link
            href="/packages"
            className="text-[13px] font-medium text-[#1A1614] hover:text-[#610D13] underline underline-offset-4 transition-colors self-start sm:self-auto"
          >
            View all {allPackages.length} packages &rarr;
          </Link>
        </div>

        {/* Clean Underline Filter Tabs (Kamaraa Directory Tab Style) */}
        <div className="flex items-center gap-6 overflow-x-auto border-b border-[#1A1614]/13 mb-8 no-scrollbar">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`py-3 text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                  isActive
                    ? "border-[#1A1614] text-[#1A1614]"
                    : "border-transparent text-[#4A443E] hover:text-[#1A1614]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Kamaraa Blog-Style 3-Column Editorial Package Cards */}
        {displayPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayPackages.map((pkg) => (
              <article
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg)}
                className="group bg-[#FFFDFA] border border-[#E4DACC] hover:border-[#CFC4B5] rounded-[16px] overflow-hidden transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_12px_30px_rgba(26,22,20,0.06)] flex flex-col cursor-pointer"
              >
                {/* Rectangular 16:10 Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E4DACC]">
                  <Image
                    src={pkg.heroImage}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-104"
                  />
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col">
                  {/* Split Meta Row: Category Left + Duration Right */}
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold uppercase tracking-[0.16em] text-[#610D13]">
                      {pkg.category}
                    </span>
                    <span className="text-[#6B635B] font-normal">{pkg.duration}</span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-2.5 text-[18px] sm:text-[19px] font-medium text-[#1A1614] group-hover:text-[#610D13] leading-[1.3] line-clamp-2 transition-colors">
                    {pkg.title}
                  </h3>

                  {/* Concise 2-Line Description */}
                  <p className="mt-2 text-[14px] text-[#4A443E] leading-relaxed line-clamp-2">
                    {pkg.overview}
                  </p>

                  {/* Bottom Price & Action Link Pinned */}
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#E4DACC]/70 mt-4">
                    <span className="text-[14px] font-medium text-[#1A1614]">
                      {pkg.startingPrice}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1A1614] group-hover:text-[#610D13] transition-colors">
                      <span>View itinerary</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-14 bg-[#FFFDFA] rounded-[16px] border border-[#E4DACC]">
            <p className="text-[#4A443E] text-sm">No packages found in this category.</p>
            <button
              type="button"
              onClick={() => setActiveTab("All")}
              className="mt-2 text-xs font-semibold text-[#610D13] underline cursor-pointer"
            >
              Show all packages
            </button>
          </div>
        )}
      </div>

      {/* Package Itinerary Quick-View Modal */}
      {selectedPackage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPackage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1614]/75 backdrop-blur-xs overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#F2EDE6] rounded-[16px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E4DACC]"
          >
            <button
              onClick={() => setSelectedPackage(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#1A1614]/70 hover:bg-[#1A1614] text-[#FBF7F2] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close itinerary"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-16/9 w-full bg-[#E4DACC]">
              <Image
                src={selectedPackage.heroImage}
                alt={selectedPackage.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FBF7F2]">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 bg-[#F2EDE6] rounded-[7px] text-[#610D13]">
                  {selectedPackage.category} &middot; {selectedPackage.duration}
                </span>
                <h3 className="text-2xl sm:text-3xl font-light tracking-[-0.025em] text-[#FBF7F2] mt-2">
                  {selectedPackage.title}
                </h3>
                <p className="text-xs text-[#FBF7F2]/85 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedPackage.destination}</span>
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4DACC]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B635B] font-semibold">
                    Starting rate
                  </p>
                  <p className="text-2xl font-medium text-[#1A1614]">{selectedPackage.startingPrice}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/packages/${selectedPackage.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] border border-[#DED5C9] bg-[#FFFDFA] hover:border-[#1A1614] text-[#1A1614] text-xs font-medium transition-colors"
                  >
                    <span>Full itinerary page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={createWhatsAppUrl(
                      `Hello PlanRoot Travels! I am interested in "${selectedPackage.title}" (${selectedPackage.destination}). Please share availability and pricing.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#610D13] hover:bg-[#7E141C] text-[#FBF7F2] text-xs font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>

              {selectedPackage.dayByDay && selectedPackage.dayByDay.length > 0 && (
                <div>
                  <h4 className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#1A1614] mb-3">
                    Day-by-day schedule
                  </h4>
                  <div className="space-y-2.5">
                    {selectedPackage.dayByDay.map((day) => (
                      <div
                        key={day.day}
                        className="p-3.5 rounded-[12px] bg-[#FFFDFA] border border-[#E4DACC]"
                      >
                        <p className="text-xs font-semibold text-[#610D13] uppercase tracking-wider">
                          Day {day.day} &middot; {day.title}
                        </p>
                        <p className="text-[13px] text-[#4A443E] mt-1 leading-relaxed">
                          {day.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedPackage.inclusions && selectedPackage.inclusions.length > 0 && (
                <div>
                  <h4 className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#1A1614] mb-3">
                    Included
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedPackage.inclusions.map((inc, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 p-2.5 rounded-[10px] bg-[#FFFDFA] border border-[#E4DACC] text-xs text-[#1A1614]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#610D13] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const pkg = selectedPackage;
                    setSelectedPackage(null);
                    openEnquiryModal({ destination: pkg.destination });
                  }}
                  className="text-xs font-medium text-[#610D13] underline underline-offset-4 cursor-pointer"
                >
                  Customize dates or hotel category for this itinerary &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
