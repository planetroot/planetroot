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
      className="relative w-full bg-[#040d1a] text-white overflow-hidden min-h-screen min-h-[100dvh] flex flex-col justify-center items-center text-center px-5 sm:px-6 pt-18 sm:pt-24 pb-8 sm:pb-14"
    >
      {/* Background Media Layer with Cinematic Pan */}
      <div className="absolute inset-0 z-0 bg-[#040d1a] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80"
          alt="Kerala luxury backwaters and holiday escapes by Planet Root Travels"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.38] animate-cinematic-pan"
        />
        {/* Deep atmospheric navy vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040d1a]/85 via-[#040d1a]/45 to-[#040d1a]" />
      </div>

      {/* 3D Cinematic Volumetric Light Aurora */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute w-[520px] sm:w-[950px] h-[340px] sm:h-[520px] rounded-full blur-[90px] sm:blur-[130px] animate-cinematic-glow transition-transform duration-700 ease-out"
          style={{
            top: "42%",
            left: "50%",
            transform: `translate(-50%, -50%) translate3d(${mouseOffset.x * 40}px, ${mouseOffset.y * 30}px, 0)`,
            background: "radial-gradient(circle, rgba(212, 175, 55, 0.14) 0%, rgba(56, 189, 248, 0.07) 45%, rgba(4, 13, 26, 0) 75%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full my-auto flex flex-col items-center justify-center text-center">
        {/* Main Hero Header with subtle desktop-only 3D tilt */}
        <div
          className="transition-transform duration-300 ease-out w-full flex flex-col items-center justify-center text-center"
          style={
            mouseOffset.x !== 0 || mouseOffset.y !== 0
              ? {
                  transform: `perspective(1000px) rotateY(${mouseOffset.x * 4}deg) rotateX(${-mouseOffset.y * 4}deg)`,
                }
              : undefined
          }
        >
          {/* Minimal Luxury Editorial Headline — Strictly Centered */}
          <h1 className="w-full font-serif-luxury tracking-[-0.02em] text-white leading-[1.02] mb-4 sm:mb-6 flex flex-col sm:flex-row items-center justify-center sm:gap-4 text-center">
            <span className="text-[3.75rem] sm:text-7xl md:text-8xl font-normal text-white/95 block text-center">
              Beyond
            </span>
            <span className="text-[4rem] sm:text-7xl md:text-8xl italic font-medium bg-gradient-to-b from-white via-stone-100 to-amber-200/90 bg-clip-text text-transparent block text-center px-1 pb-1">
              borders.
            </span>
          </h1>

          {/* Minimal Luxury Subtitle */}
          <p className="text-[13px] sm:text-base md:text-lg text-stone-300/90 font-light max-w-[300px] sm:max-w-xl mx-auto text-center leading-relaxed mb-7 sm:mb-9">
            Crafting bespoke luxury journeys for the discerning traveler. Your gateway to the soul of God&apos;s Own Country and beyond.
          </p>

          {/* Action Buttons: Minimal Solid White + Glass */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 w-full max-w-[270px] sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-stone-200 text-black font-semibold text-[11px] sm:text-xs tracking-[0.14em] uppercase transition-all duration-300 shadow-xl hover:scale-105 cursor-pointer"
            >
              <span>Explore Stays &amp; Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 sm:py-3.5 rounded-full bg-white/5 hover:bg-white/12 text-white border border-white/25 hover:border-white text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>For Enquiry</span>
            </a>
          </div>

          {/* Ultra-Minimal Transparent White Service Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 max-w-sm sm:max-w-2xl mx-auto">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/8 hover:bg-white/18 text-white/85 hover:text-white border border-white/15 hover:border-white/35 text-[10.5px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              International Packages
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/8 hover:bg-white/18 text-white/85 hover:text-white border border-white/15 hover:border-white/35 text-[10.5px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Domestic Trips
            </button>

            <button
              type="button"
              onClick={() => scrollTo("featured-resorts-section")}
              className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/8 hover:bg-white/18 text-white/85 hover:text-white border border-white/15 hover:border-white/35 text-[10.5px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Resort Booking
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/8 hover:bg-white/18 text-white/85 hover:text-white border border-white/15 hover:border-white/35 text-[10.5px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Honeymoon Specials
            </button>

            <button
              type="button"
              onClick={() => openEnquiryModal({ destination: "Custom Plan" })}
              className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/8 hover:bg-white/18 text-white/85 hover:text-white border border-white/15 hover:border-white/35 text-[10.5px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Custom Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
