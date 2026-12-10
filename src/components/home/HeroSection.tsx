"use client";

import { ArrowRight } from "lucide-react";
import { createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

export default function HeroSection() {
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const { openEnquiryModal } = useEnquiryModal();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full bg-[#F7F6F4] text-[#181415] overflow-hidden min-h-screen min-h-[100dvh] flex flex-col justify-center items-center text-center px-5 sm:px-8 pt-28 sm:pt-32 pb-20 sm:pb-24"
    >
      {/* Elegant Minimal White Animated Diagonal Light-Silk Canvas */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#F1F0EE] via-[#FFFFFF] to-[#ECEAE6]"
        aria-hidden="true"
      >
        {/* Diagonal Satin Beam 1 — Broad Luminous Pearl Highlight */}
        <div
          className="animate-satin-beam-1 absolute -top-[45%] -left-[35%] w-[180%] h-[190%] opacity-90"
          style={{
            background:
              "linear-gradient(90deg, transparent 10%, rgba(255,255,255,0.92) 34%, rgba(230,226,220,0.42) 48%, rgba(255,255,255,0.95) 60%, transparent 82%)",
          }}
        />

        {/* Diagonal Satin Beam 2 — Soft Architectural Shadow Fold */}
        <div
          className="animate-satin-beam-2 absolute -top-[45%] -left-[35%] w-[180%] h-[190%] opacity-85"
          style={{
            background:
              "linear-gradient(90deg, transparent 18%, rgba(212,207,201,0.34) 38%, rgba(255,255,255,0.88) 52%, rgba(220,215,209,0.28) 66%, transparent 84%)",
          }}
        />

        {/* Diagonal Satin Beam 3 — Crisp Architectural Sunbeam Streak */}
        <div
          className="animate-satin-beam-3 absolute -top-[40%] -left-[30%] w-[170%] h-[180%] opacity-80"
          style={{
            background:
              "linear-gradient(90deg, transparent 28%, rgba(255,255,255,0.96) 47%, rgba(184,125,59,0.05) 52%, rgba(255,255,255,0.9) 57%, transparent 74%)",
          }}
        />

        {/* Soft Studio Ambient Center Diffuser */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 50% 48%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0) 75%)",
          }}
        />

        {/* Seamless Alabaster Fade into Destinations Section */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#FAF8F5]" />
      </div>

      {/* Centered Editorial Content */}
      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center">
        {/* Absans Display Headline — Swiss Architectural Minimalism */}
        <h1 className="w-full font-hero-display font-normal tracking-[-0.035em] leading-[0.94] mb-8 sm:mb-7 flex flex-col sm:flex-row items-center justify-center sm:gap-4 text-center">
          <span className="text-[3.85rem] sm:text-7xl md:text-[5.5rem] text-[#141112] block text-center">
            Beyond
          </span>
          <span className="text-[3.85rem] sm:text-7xl md:text-[5.5rem] text-[#610D13] block text-center">
            borders.
          </span>
        </h1>

        {/* Minimal Luxury Subtitle (Desktop / Tablet only — hidden on mobile UI) */}
        <p className="hidden sm:block text-[15px] md:text-[17px] text-[#524A4C] font-light max-w-xl mx-auto text-center leading-relaxed tracking-[0.005em] mb-10">
          Crafting bespoke luxury journeys for the discerning traveler. Your gateway to the soul of God&apos;s Own Country and beyond.
        </p>

        {/* Primary Action Row — Crisp Obsidian & Frosted Pearl */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-9 sm:mb-10 w-full max-w-[285px] sm:max-w-none mx-auto">
          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#141112] hover:bg-[#610D13] text-[#FAF8F5] font-medium text-[11px] sm:text-xs tracking-[0.14em] uppercase transition-colors duration-300 shadow-[0_10px_28px_rgba(20,17,18,0.14)] cursor-pointer"
          >
            <span>Explore Stays &amp; Packages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#141112] border border-[#181415]/15 hover:border-[#610D13]/45 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase transition-all duration-300 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.04)] cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
            <span>For Enquiry</span>
          </a>
        </div>

        {/* Minimal Single-Color Frosted White Service Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-[360px] sm:max-w-2xl mx-auto">
          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/75 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            International Packages
          </button>

          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/75 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            Domestic Trips
          </button>

          <button
            type="button"
            onClick={() => scrollTo("featured-resorts-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/75 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            Resort Booking
          </button>

          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/75 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            Honeymoon Specials
          </button>

          <button
            type="button"
            onClick={() => openEnquiryModal({ destination: "Custom Plan" })}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/75 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            Custom Plan
          </button>
        </div>
      </div>

      {/* Ultra-Minimal Bottom Scroll Cue */}
      <button
        type="button"
        onClick={() => scrollTo("destinations-section")}
        aria-label="Scroll to Destinations"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#181415]/35 hover:text-[#610D13] transition-colors cursor-pointer"
      >
        <span className="block w-[1px] h-7 bg-current opacity-60" />
      </button>
    </section>
  );
}
