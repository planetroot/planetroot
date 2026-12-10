"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

const HERO_BACKDROPS = [
  {
    src: "https://images.unsplash.com/photo-1756244866467-f4682840070c?auto=format&fit=crop&w=1920&q=85",
    alt: "High-altitude infinity pool overlooking misty alpine valleys — PlanRoot Travels",
  },
  {
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=85",
    alt: "Architectural hillside glass residence and private infinity pool villa",
  },
  {
    src: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1920&q=85",
    alt: "Turquoise Indian Ocean lagoon and luxury overwater villa pier",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=85",
    alt: "Warm dusk luxury resort courtyard and tranquil lap pool retreat",
  },
  {
    src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1920&q=85",
    alt: "Mediterranean coastal terrace overlooking golden sunset horizons",
  },
];

export default function HeroSection() {
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const { openEnquiryModal } = useEnquiryModal();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_BACKDROPS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full bg-[#110D0E] text-[#FAF8F5] overflow-hidden min-h-screen min-h-[100dvh] flex flex-col justify-center items-center text-center px-5 sm:px-8 pt-28 sm:pt-32 pb-20 sm:pb-24"
    >
      {/* Background Media Layer — Film-Grade Hospitality Photography */}
      <div className="absolute inset-0 z-0 bg-[#110D0E] overflow-hidden">
        {HERO_BACKDROPS.map((bg, idx) => (
          <div
            key={bg.src}
            className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
              idx === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={bg.src}
              alt={bg.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center brightness-[0.52] contrast-[1.04] animate-cinematic-pan"
            />
          </div>
        ))}
        {/* Clean Architectural Vignette — Neutral Smoked Charcoal preserving true colors */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#110D0E]/75 via-[#110D0E]/28 to-[#110D0E]/92" />
      </div>

      {/* Centered Editorial Content */}
      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center">
        {/* Absans Display Headline — Crisp Swiss-Architectural Hospitality Typography */}
        <h1 className="w-full font-hero-display font-normal tracking-[-0.035em] leading-[0.94] mb-8 sm:mb-7 flex flex-col sm:flex-row items-center justify-center sm:gap-4 text-center">
          <span className="text-[3.85rem] sm:text-7xl md:text-[5.5rem] text-[#FAF8F5] block text-center">
            Beyond
          </span>
          <span className="text-[3.85rem] sm:text-7xl md:text-[5.5rem] text-[#E2BC84] block text-center">
            borders.
          </span>
        </h1>

        {/* Minimal Luxury Subtitle (Desktop / Tablet only — hidden on mobile UI) */}
        <p className="hidden sm:block text-[15px] md:text-[17px] text-[#FAF8F5]/85 font-light max-w-xl mx-auto text-center leading-relaxed tracking-[0.01em] mb-10">
          Crafting bespoke luxury journeys for the discerning traveler. Your gateway to the soul of God&apos;s Own Country and beyond.
        </p>

        {/* Primary Action Row — Crisp Architectural Contrast */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-9 sm:mb-10 w-full max-w-[285px] sm:max-w-none mx-auto">
          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FAF8F5] hover:bg-[#E2BC84] text-[#110D0E] font-semibold text-[11px] sm:text-xs tracking-[0.14em] uppercase transition-colors duration-300 shadow-lg cursor-pointer"
          >
            <span>Explore Stays &amp; Packages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#110D0E]/55 hover:bg-[#610D13] text-[#FAF8F5] border border-[#E2BC84]/45 hover:border-[#E2BC84] text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase transition-all duration-300 backdrop-blur-md cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
            <span>For Enquiry</span>
          </a>
        </div>

        {/* Single-Color Translucent White Service Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-[360px] sm:max-w-2xl mx-auto">
          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white/95 border border-white/25 hover:border-white/50 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md cursor-pointer"
          >
            International Packages
          </button>

          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white/95 border border-white/25 hover:border-white/50 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md cursor-pointer"
          >
            Domestic Trips
          </button>

          <button
            type="button"
            onClick={() => scrollTo("featured-resorts-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white/95 border border-white/25 hover:border-white/50 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md cursor-pointer"
          >
            Resort Booking
          </button>

          <button
            type="button"
            onClick={() => scrollTo("packages-section")}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white/95 border border-white/25 hover:border-white/50 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md cursor-pointer"
          >
            Honeymoon Specials
          </button>

          <button
            type="button"
            onClick={() => openEnquiryModal({ destination: "Custom Plan" })}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white/95 border border-white/25 hover:border-white/50 text-[11px] sm:text-xs font-normal tracking-wide transition-colors duration-200 backdrop-blur-md cursor-pointer"
          >
            Custom Plan
          </button>
        </div>
      </div>

      {/* Subtle Architectural Slide Progress Rail */}
      <div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2"
        aria-hidden="true"
      >
        {HERO_BACKDROPS.map((bg, idx) => (
          <button
            key={bg.src}
            type="button"
            onClick={() => setActiveSlide(idx)}
            tabIndex={-1}
            className={`h-[2px] rounded-full transition-all duration-500 cursor-pointer ${
              idx === activeSlide
                ? "w-8 bg-[#E2BC84]"
                : "w-3 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
