"use client";

import Image from "next/image";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

export default function GetawayCtaSection() {
  const { openEnquiryModal } = useEnquiryModal();
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <section className="py-10 sm:py-14 bg-[#F2EDE6]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Kamaraa Signature Split Dark Card Banner */}
        <div className="rounded-[14px] overflow-hidden bg-[#1A1614] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Copy Column (5 cols / ~1fr) */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FBF7F2]/70">
              Direct Travel Desk
            </p>

            <h2 className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-[#FBF7F2] leading-[1.18]">
              Planning a resort stay, family circuit or honeymoon trip?
            </h2>

            <p className="mt-3 text-[14px] text-[#FBF7F2]/75 font-normal leading-relaxed max-w-md">
              Message us with your dates and destination before you book. We check real room availability, confirm views, and share clear partner tariffs upfront.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal({ destination: "Custom Itinerary" })}
                className="h-[44px] px-5 rounded-[10px] bg-[#FFFDFA] hover:bg-white text-[#1A1614] hover:text-[#610D13] text-[13px] font-semibold transition-colors cursor-pointer"
              >
                Plan your trip
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[44px] px-5 rounded-[10px] border border-[#FBF7F2]/30 hover:border-[#FBF7F2] text-[#FBF7F2] text-[13px] font-medium inline-flex items-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Photography Column (7 cols / ~1.3fr) */}
          <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[310px] bg-[#2D2622]">
            <Image
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=85"
              alt="Heritage estate villa and garden architecture curated by PlanRoot"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
