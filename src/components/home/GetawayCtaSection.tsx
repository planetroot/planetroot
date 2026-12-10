"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

export default function GetawayCtaSection() {
  const { openEnquiryModal } = useEnquiryModal();
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <section className="relative w-full py-18 sm:py-24 overflow-hidden bg-[#1C0408] text-white">
      {/* Background Image: Luxury cinematic escape */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury travel escapes by PlanRoot"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C0408] via-[#1C0408]/85 to-[#1C0408]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 text-center lg:text-left">
          {/* Left: Refined Headline & Editorial Copy */}
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light text-white leading-[1.18]">
              Ready to Plan Your <br className="hidden sm:inline" />
              <span className="font-semibold text-white">Next Escape?</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-300 font-light leading-relaxed">
              Share your dates and preferred destination. Our specialists verify availability, coordinate partner rates, and send a personalized plan directly on WhatsApp.
            </p>
          </div>

          {/* Right: Warm Champagne & Transparent Burgundy Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#FCF9F6] hover:bg-[#E2BC84] text-[#1C0408] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all shadow-xl hover:scale-105 duration-200 whitespace-nowrap cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#1C0408]" />
              <span>Contact on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => openEnquiryModal({ destination: "Anywhere in the World" })}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#610D13]/40 hover:bg-[#610D13]/80 text-white font-medium text-xs sm:text-sm tracking-wider uppercase transition-all border border-[#E2BC84]/40 hover:border-[#E2BC84] whitespace-nowrap cursor-pointer backdrop-blur-sm"
            >
              <span>Custom Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
