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
      className="relative w-full bg-[#FFFFFF] text-[#181415] overflow-hidden min-h-screen min-h-[100dvh] flex flex-col justify-center items-center text-center px-5 sm:px-8 pt-28 sm:pt-32 pb-20 sm:pb-24"
    >
      {/* Flowing Curvy White Background Animation (Endless Layered Silk Waves) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FAFAFA] to-[#F5F4F2]"
        aria-hidden="true"
      >
        {/* Wave Layer 1: Broad Upper-Mid Pearl Satin Wave */}
        <div className="animate-curvy-wave-1 absolute inset-y-0 left-0 w-[200%] h-full">
          <svg
            viewBox="0 0 2880 900"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="curvyRibbonGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#EBE9E5" stopOpacity="0.45" />
                <stop offset="35%" stopColor="#F5F3F0" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,330 C360,210 720,460 1080,350 C1260,295 1350,310 1440,330 C1800,210 2160,460 2520,350 C2700,295 2790,310 2880,330 L2880,900 L0,900 Z"
              fill="url(#curvyRibbonGrad1)"
            />
            <path
              d="M0,330 C360,210 720,460 1080,350 C1260,295 1350,310 1440,330 C1800,210 2160,460 2520,350 C2700,295 2790,310 2880,330"
              fill="none"
              stroke="#E2DFDA"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
          </svg>
        </div>

        {/* Wave Layer 2: Counter-Gliding Intersecting Ribbon Fold */}
        <div className="animate-curvy-wave-2 absolute inset-y-0 left-0 w-[200%] h-full">
          <svg
            viewBox="0 0 2880 900"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="curvyRibbonGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E4E1DC" stopOpacity="0.48" />
                <stop offset="40%" stopColor="#F4F2EE" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,450 C320,560 720,280 1120,420 C1280,475 1360,465 1440,450 C1760,560 2160,280 2560,420 C2720,475 2800,465 2880,450 L2880,900 L0,900 Z"
              fill="url(#curvyRibbonGrad2)"
            />
            <path
              d="M0,450 C320,560 720,280 1120,420 C1280,475 1360,465 1440,450 C1760,560 2160,280 2560,420 C2720,475 2800,465 2880,450"
              fill="none"
              stroke="#DEDAD3"
              strokeWidth="1.25"
              strokeOpacity="0.75"
            />
          </svg>
        </div>

        {/* Wave Layer 3: Gentle Vertical-Floating Silky Contour Waves */}
        <div className="animate-curvy-float absolute inset-0">
          <div className="animate-curvy-wave-3 absolute inset-y-0 left-0 w-[200%] h-full">
            <svg
              viewBox="0 0 2880 900"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="curvyRibbonGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E9E6E0" stopOpacity="0.38" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,560 C420,430 820,680 1200,520 C1320,470 1380,520 1440,560 C1860,430 2260,680 2640,520 C2760,470 2820,520 2880,560 L2880,900 L0,900 Z"
                fill="url(#curvyRibbonGrad3)"
              />
              {/* Gossamer Curvy Hairline Strokes Matching Reference Flow */}
              <path
                d="M0,250 C360,150 720,340 1080,230 C1260,175 1350,220 1440,250 C1800,150 2160,340 2520,230 C2700,175 2790,220 2880,250"
                fill="none"
                stroke="#EAE7E2"
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />
              <path
                d="M0,560 C420,430 820,680 1200,520 C1320,470 1380,520 1440,560 C1860,430 2260,680 2640,520 C2760,470 2820,520 2880,560"
                fill="none"
                stroke="#DFDBD4"
                strokeWidth="1.35"
                strokeOpacity="0.68"
              />
              <path
                d="M0,690 C380,770 760,570 1140,660 C1290,695 1370,695 1440,690 C1820,770 2200,570 2580,660 C2730,695 2810,695 2880,690"
                fill="none"
                stroke="#E5E1DA"
                strokeWidth="1.2"
                strokeOpacity="0.7"
              />
            </svg>
          </div>
        </div>

        {/* Soft Studio Luminance Center Diffuser */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 47%, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0) 78%)",
          }}
        />

        {/* Seamless Fade into Destinations Section */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#FAF8F5]" />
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/85 hover:bg-white text-[#141112] border border-[#181415]/15 hover:border-[#610D13]/45 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase transition-all duration-300 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.04)] cursor-pointer"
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
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/80 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            International Packages
          </button>

          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/80 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            Domestic Trips
          </button>

          <button
            type="button"
            onClick={() => scrollTo("featured-resorts-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/80 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            Resort Booking
          </button>

          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/80 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            Honeymoon Specials
          </button>

          <button
            type="button"
            onClick={() => openEnquiryModal({ destination: "Custom Plan" })}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/80 hover:bg-white text-[#2A2324] border border-[#181415]/10 hover:border-[#181415]/28 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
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
