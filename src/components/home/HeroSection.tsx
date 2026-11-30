"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

export default function HeroSection() {
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const { openEnquiryModal } = useEnquiryModal();
  const heroRef = useRef<HTMLElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full bg-[#040d1a] text-white overflow-hidden min-h-[100svh] flex flex-col justify-center items-center text-center px-4 sm:px-6 pt-20 sm:pt-24 pb-10 sm:pb-16"
    >
      {/* Background Media Layer with Cinematic Pan */}
      <div className="absolute inset-0 z-0 bg-[#040d1a] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80"
          alt="Kerala luxury backwaters and holiday escapes by Planet Root Travels"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.42] animate-cinematic-pan"
        />
        {/* Nightingale deep navy overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040d1a]/85 via-[#040d1a]/55 to-[#040d1a]" />
      </div>

      {/* 3D Cinematic Volumetric Light Aurora */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute w-[600px] sm:w-[950px] h-[350px] sm:h-[520px] rounded-full blur-[90px] sm:blur-[130px] animate-cinematic-glow transition-transform duration-700 ease-out"
          style={{
            top: "40%",
            left: "50%",
            transform: `translate(-50%, -50%) translate3d(${mouseOffset.x * 45}px, ${mouseOffset.y * 35}px, 0)`,
            background: "radial-gradient(circle, rgba(212, 175, 55, 0.16) 0%, rgba(56, 189, 248, 0.08) 45%, rgba(4, 13, 26, 0) 75%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full my-auto flex flex-col items-center justify-center text-center">
        {/* Main Hero Header with 3D Depth Perspective */}
        <div
          className="transition-transform duration-300 ease-out w-full flex flex-col items-center justify-center text-center"
          style={{
            transform: `perspective(1000px) rotateY(${mouseOffset.x * 4}deg) rotateX(${-mouseOffset.y * 4}deg) translateZ(10px)`,
          }}
        >
          {/* Subtle Luxury Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 sm:mb-6 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase text-stone-200">
              Bespoke Journeys &amp; Private Stays
            </span>
          </div>

          {/* Minimal Luxury Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-light tracking-tight text-white leading-[1.08] mb-4 sm:mb-6">
            Beyond{" "}
            <span className="font-semibold bg-gradient-to-r from-white via-stone-100 to-amber-200/90 bg-clip-text text-transparent">
              borders.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-base md:text-lg text-stone-300 font-light max-w-xl sm:max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-9 px-2">
            Crafting bespoke luxury journeys for the discerning traveler. Your gateway to the soul of God&apos;s Own Country and beyond.
          </p>

          {/* Action Buttons: Solid White + Glass */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-7 sm:mb-8 w-full max-w-xs sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-full bg-white hover:bg-stone-200 text-black font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-xl hover:scale-105 cursor-pointer"
            >
              <span>Explore Stays &amp; Packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white text-xs sm:text-sm font-medium tracking-wider uppercase transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>For Enquiry</span>
            </a>
          </div>

          {/* Clean Minimal Service Buttons - Unified Transparent White */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-2xl mx-auto px-2">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 hover:border-white/40 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              International Packages
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 hover:border-white/40 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Domestic Trips
            </button>

            <button
              type="button"
              onClick={() => scrollTo("featured-resorts-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 hover:border-white/40 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Resort Booking
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 hover:border-white/40 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Honeymoon Specials
            </button>

            <button
              type="button"
              onClick={() => openEnquiryModal({ destination: "Custom Plan" })}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 hover:border-white/40 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Custom Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
