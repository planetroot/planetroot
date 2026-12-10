"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

const HERO_BACKDROPS = [
  {
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=85",
    alt: "Oceanfront luxury infinity pool sanctuary by PlanRoot Travels",
  },
  {
    src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1920&q=85",
    alt: "Overwater luxury villas and turquoise lagoon holiday escape",
  },
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=85",
    alt: "Twilight architectural boutique resort and private pool retreat",
  },
  {
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=85",
    alt: "Golden hour alpine mountain lake and domestic tour vistas",
  },
];

export default function HeroSection() {
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const { openEnquiryModal } = useEnquiryModal();
  const heroRef = useRef<HTMLElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_BACKDROPS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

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
      className="relative w-full bg-[#1C0408] text-white overflow-hidden min-h-screen min-h-[100dvh] flex flex-col justify-center items-center text-center px-5 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20"
    >
      {/* Background Media Layer — Crossfading Premium Travel Backdrops */}
      <div className="absolute inset-0 z-0 bg-[#1C0408] overflow-hidden">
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
              className="object-cover object-center filter brightness-[0.46] animate-cinematic-pan"
            />
          </div>
        ))}
        {/* Deep atmospheric burgundy vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C0408]/85 via-[#1C0408]/42 to-[#1C0408]" />
      </div>

      {/* 3D Cinematic Volumetric Light Aurora — Warm Bronze & Deep Burgundy */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute w-[520px] sm:w-[950px] h-[340px] sm:h-[520px] rounded-full blur-[90px] sm:blur-[130px] animate-cinematic-glow transition-transform duration-700 ease-out"
          style={{
            top: "44%",
            left: "50%",
            transform: `translate(-50%, -50%) translate3d(${mouseOffset.x * 40}px, ${mouseOffset.y * 30}px, 0)`,
            background: "radial-gradient(circle, rgba(184, 125, 59, 0.2) 0%, rgba(126, 20, 28, 0.16) 45%, rgba(28, 4, 8, 0) 75%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center">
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
          {/* Architectural Editorial Headline — Bodoni Moda Luxury Display */}
          <h1 className="w-full font-hero-display tracking-[-0.025em] text-[#FCF9F6] leading-[0.96] mb-9 sm:mb-7 flex flex-col sm:flex-row items-center justify-center sm:gap-5 text-center">
            <span className="text-[4.15rem] sm:text-7xl md:text-8xl font-normal text-[#FCF9F6] block text-center">
              Beyond
            </span>
            <span className="text-[4.35rem] sm:text-7xl md:text-8xl italic font-medium bg-gradient-to-b from-[#FFFDFB] via-[#F4E6D6] to-[#D6A366] bg-clip-text text-transparent block text-center px-2 pb-1">
              borders.
            </span>
          </h1>

          {/* Minimal Luxury Subtitle (Desktop / Tablet only — hidden on mobile UI) */}
          <p className="hidden sm:block text-base md:text-lg text-stone-200/90 font-light max-w-xl mx-auto text-center leading-relaxed mb-10">
            Crafting bespoke luxury journeys for the discerning traveler. Your gateway to the soul of God&apos;s Own Country and beyond.
          </p>

          {/* Action Buttons: Luminous Champagne Bronze + Burgundy Glass */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-8 sm:mb-9 w-full max-w-[280px] sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FCF9F6] hover:bg-[#E2BC84] text-[#1C0408] font-semibold text-[11px] sm:text-xs tracking-[0.14em] uppercase transition-all duration-300 shadow-xl hover:scale-105 cursor-pointer"
            >
              <span>Explore Stays &amp; Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#610D13]/40 hover:bg-[#610D13]/75 text-white border border-[#E2BC84]/40 hover:border-[#E2BC84] text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>For Enquiry</span>
            </a>
          </div>

          {/* Ultra-Minimal Transparent White Service Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-[360px] sm:max-w-2xl mx-auto">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#E2BC84]/25 text-white/90 hover:text-[#FFF7ED] border border-white/20 hover:border-[#E2BC84]/50 text-[11px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              International Packages
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#E2BC84]/25 text-white/90 hover:text-[#FFF7ED] border border-white/20 hover:border-[#E2BC84]/50 text-[11px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Domestic Trips
            </button>

            <button
              type="button"
              onClick={() => scrollTo("featured-resorts-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#E2BC84]/25 text-white/90 hover:text-[#FFF7ED] border border-white/20 hover:border-[#E2BC84]/50 text-[11px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Resort Booking
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#E2BC84]/25 text-white/90 hover:text-[#FFF7ED] border border-white/20 hover:border-[#E2BC84]/50 text-[11px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Honeymoon Specials
            </button>

            <button
              type="button"
              onClick={() => openEnquiryModal({ destination: "Custom Plan" })}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#E2BC84]/25 text-white/90 hover:text-[#FFF7ED] border border-white/20 hover:border-[#E2BC84]/50 text-[11px] sm:text-xs font-normal tracking-wide transition-all backdrop-blur-md cursor-pointer"
            >
              Custom Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
