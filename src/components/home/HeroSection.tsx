"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { TourTag } from "@/components/common/TourTag";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

// Featured Floating Cards (Nightingale Holidays signature style)
const FEATURED_CARDS = [
  {
    id: "fc-munnar",
    title: "Munnar Highlands",
    destination: "Munnar, Kerala",
    category: "Domestic",
    duration: "4D / 3N",
    price: "₹ 18,500",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80",
    subtitle: "Colonial planter bungalows & mist trails",
    targetSection: "packages-section",
  },
  {
    id: "fc-wayanad",
    title: "Wayanad Rainforest Villa",
    destination: "900 Kandi, Wayanad",
    category: "Resort",
    duration: "Per Night",
    price: "₹ 15,000",
    image: "/images/zeno-village/zeno-infinity-pool-valley.jpg",
    subtitle: "Private heated infinity pool over valley",
    targetSection: "featured-resorts-section",
  },
  {
    id: "fc-kashmir",
    title: "Kashmir Paradise Valley",
    destination: "Srinagar & Gulmarg",
    category: "Domestic",
    duration: "6D / 5N",
    price: "₹ 28,500",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    subtitle: "Dal Lake houseboat & Gulmarg gondola",
    targetSection: "packages-section",
  },
  {
    id: "fc-maldives",
    title: "Maldives Overwater Escape",
    destination: "Male Atoll, Maldives",
    category: "International",
    duration: "5D / 4N",
    price: "₹ 85,000",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    subtitle: "Seaplane transfer & turquoise reef villas",
    targetSection: "packages-section",
  },
  {
    id: "fc-bali",
    title: "Bali Tropical Retreat",
    destination: "Ubud & Seminyak, Bali",
    category: "International",
    duration: "6D / 5N",
    price: "₹ 42,000",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    subtitle: "Jungle canopy plunge pool & rice terraces",
    targetSection: "packages-section",
  },
];

export default function HeroSection() {
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const { openEnquiryModal } = useEnquiryModal();
  const heroRef = useRef<HTMLElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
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

  const handleScroll = (direction: "left" | "right") => {
    if (scrollTrackRef.current) {
      const scrollAmount = 300;
      scrollTrackRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const onTrackScroll = () => {
    if (scrollTrackRef.current) {
      const scrollLeft = scrollTrackRef.current.scrollLeft;
      const cardWidth = 280;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveCardIndex(Math.min(Math.max(index, 0), FEATURED_CARDS.length - 1));
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full bg-[#040d1a] text-white overflow-hidden pt-24 sm:pt-28 pb-14"
    >
      {/* Background Media Layer with Cinematic Pan */}
      <div className="absolute inset-0 z-0 bg-[#040d1a] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80"
          alt="Kerala luxury backwaters and holiday escapes by Planet Root Travels"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.45] animate-cinematic-pan"
        />
        {/* Nightingale deep navy overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040d1a]/85 via-[#040d1a]/60 to-[#040d1a]" />
      </div>

      {/* 3D Cinematic Volumetric Light Aurora */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute w-[600px] sm:w-[900px] h-[350px] sm:h-[500px] rounded-full blur-[90px] sm:blur-[120px] animate-cinematic-glow transition-transform duration-700 ease-out"
          style={{
            top: "28%",
            left: "50%",
            transform: `translate(-50%, -50%) translate3d(${mouseOffset.x * 45}px, ${mouseOffset.y * 35}px, 0)`,
            background: "radial-gradient(circle, rgba(212, 175, 55, 0.14) 0%, rgba(56, 189, 248, 0.08) 45%, rgba(4, 13, 26, 0) 75%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header with 3D Depth Perspective */}
        <div
          className="text-center max-w-4xl mx-auto pt-8 sm:pt-14 pb-6 sm:pb-10 transition-transform duration-300 ease-out"
          style={{
            transform: `perspective(1000px) rotateY(${mouseOffset.x * 5}deg) rotateX(${-mouseOffset.y * 5}deg) translateZ(12px)`,
          }}
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-300 mb-6 backdrop-blur-md">
            <span>PLANET ROOT TRAVELS</span>
          </div>

          {/* Minimal Luxury Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-light tracking-tight text-white leading-[1.08] mb-4">
            Beyond <span className="font-semibold text-white">borders.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-stone-300 font-light max-w-2xl mx-auto leading-relaxed mb-8">
            Personally verified luxury resorts, private pool villas, and bespoke holiday packages with direct WhatsApp coordination.
          </p>

          {/* Action Buttons: Solid White + Glass */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-7">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-stone-200 text-black font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-xl hover:scale-105 cursor-pointer"
            >
              <span>Explore Stays &amp; Packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white text-xs sm:text-sm font-medium tracking-wider uppercase transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>For Enquiry</span>
            </a>
          </div>

          {/* Clean Minimal Service Buttons - Icon-free & refined */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border border-sky-400/25 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer hover:border-sky-300"
            >
              International Packages
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 border border-emerald-400/25 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer hover:border-emerald-300"
            >
              Domestic Trips
            </button>

            <button
              type="button"
              onClick={() => scrollTo("featured-resorts-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-400/25 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer hover:border-amber-300"
            >
              Resort Booking
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-400/25 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer hover:border-rose-300"
            >
              Honeymoon Specials
            </button>

            <button
              type="button"
              onClick={() => openEnquiryModal({ destination: "Custom Plan" })}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 border border-white/20 text-[11px] sm:text-xs font-medium tracking-wide transition-all backdrop-blur-md cursor-pointer hover:border-white/40"
            >
              Custom Plans
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* FLOATING SHOWCASE CARDS (Compact, Minimal & Right-Scroll) */}
        {/* ========================================================= */}
        <div className="mt-4 sm:mt-6 pt-3">
          <div className="flex items-center justify-between mb-3 px-1">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-stone-400">
                FEATURED HIGHLIGHTS
              </p>
              <p className="text-xs text-stone-300 font-light">
                Handpicked resorts, domestic tours &amp; international getaways
              </p>
            </div>

            {/* Scroll Navigation Arrows */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Previous card"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Next card"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>

          {/* Cards Carousel Track - Reduced height & sleek layout */}
          <div
            ref={scrollTrackRef}
            onScroll={onTrackScroll}
            className="flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto pb-3 no-scrollbar snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {FEATURED_CARDS.map((card) => (
              <div
                key={card.id}
                onClick={() => {
                  if (card.category === "Resort") {
                    scrollTo("featured-resorts-section");
                  } else {
                    scrollTo("packages-section");
                  }
                }}
                className="group relative flex-none w-[240px] sm:w-[260px] lg:w-[270px] rounded-xl sm:rounded-2xl overflow-hidden bg-[#071324]/90 border border-white/15 shadow-xl hover:border-white/40 card-3d-depth cursor-pointer snap-start flex flex-col justify-between"
              >
                {/* Compact Image Box */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="270px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071324] via-[#071324]/30 to-transparent" />

                  {/* Distinct Tour / Resort Tag */}
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <TourTag category={card.category} size="sm" />
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-2.5 right-2.5 z-10">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] text-white font-medium">
                      {card.duration}
                    </span>
                  </div>
                </div>

                {/* Content Box - Reduced Height */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-amber-200 transition-colors line-clamp-1">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[11px] text-stone-400 font-light flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                      <span className="truncate">{card.destination}</span>
                    </p>
                  </div>

                  {/* Starting Price and Quick Action */}
                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-stone-400 block font-medium">
                        {card.category === "Resort" ? "Starting Rate" : "From"}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white">
                        {card.price}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-300 group-hover:text-white transition-colors">
                      <span>View</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Dot Indicators */}
          <div className="flex sm:hidden items-center justify-center gap-1.5 mt-2">
            {FEATURED_CARDS.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeCardIndex === i ? "w-5 bg-white" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
