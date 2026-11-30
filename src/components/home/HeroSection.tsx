"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MapPin,
  Clock,
  Globe,
  Building2,
  Heart,
  Compass,
} from "lucide-react";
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

const CATEGORY_TABS = [
  { label: "All Experiences", target: "packages-section" },
  { label: "Resorts & Villas", target: "featured-resorts-section" },
  { label: "Domestic Tours", target: "packages-section" },
  { label: "International Tours", target: "packages-section" },
  { label: "Honeymoon Specials", target: "packages-section" },
];

export default function HeroSection() {
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const { openEnquiryModal } = useEnquiryModal();
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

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
    <section id="home" className="relative w-full bg-[#040d1a] text-white overflow-hidden pt-24 sm:pt-28 pb-14">
      {/* Background Media Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2560&q=85"
          alt="Kerala luxury backwaters and holiday escapes by Planet Root Travels"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.45] scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Nightingale deep navy overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040d1a]/80 via-[#040d1a]/60 to-[#040d1a]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto pt-8 sm:pt-14 pb-8 sm:pb-12">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-200 mb-6 backdrop-blur-md">
            <span>PLANET ROOT TRAVELS</span>
          </div>

          {/* Headline inspired by Nightingale Holidays */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-light tracking-tight text-white leading-[1.12] mb-5">
            Journey Beyond <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-stone-100 to-stone-300">
              Every Destination
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-stone-300 font-light max-w-2xl mx-auto leading-relaxed mb-8">
            Personally verified luxury resorts, private pool villas, and bespoke domestic &amp; international holiday packages with direct WhatsApp coordination.
          </p>

          {/* Action Buttons: White Solid + Transparent Glass */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-7">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-stone-200 text-black font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-xl hover:scale-105 cursor-pointer"
            >
              <span>Explore Packages &amp; Stays</span>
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

          {/* Quick Service Buttons (International Packages, Domestic Trips, Resort Booking, Honeymoon Specials, Custom Plans) */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-400/30 text-[11px] sm:text-xs font-semibold tracking-wide transition-all backdrop-blur-md cursor-pointer hover:scale-105 shadow-xs"
            >
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span>International Packages</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-400/30 text-[11px] sm:text-xs font-semibold tracking-wide transition-all backdrop-blur-md cursor-pointer hover:scale-105 shadow-xs"
            >
              <Compass className="w-3.5 h-3.5 text-emerald-400" />
              <span>Domestic Trips</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("featured-resorts-section")}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-400/30 text-[11px] sm:text-xs font-semibold tracking-wide transition-all backdrop-blur-md cursor-pointer hover:scale-105 shadow-xs"
            >
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Resort Booking</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("packages-section")}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-400/30 text-[11px] sm:text-xs font-semibold tracking-wide transition-all backdrop-blur-md cursor-pointer hover:scale-105 shadow-xs"
            >
              <Heart className="w-3.5 h-3.5 text-rose-400" />
              <span>Honeymoon Specials</span>
            </button>

            <button
              type="button"
              onClick={() => openEnquiryModal({ destination: "Custom Plan" })}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 border border-white/20 text-[11px] sm:text-xs font-semibold tracking-wide transition-all backdrop-blur-md cursor-pointer hover:scale-105 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-stone-300" />
              <span>Custom Plans</span>
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* FLOATING SHOWCASE CARDS (Nightingale Holidays Signature) */}
        {/* ========================================================= */}
        <div className="mt-4 sm:mt-8 pt-4">
          <div className="flex items-center justify-between mb-4 px-1">
            <div>
              <p className="text-[11px] font-semibold tracking-widest uppercase text-stone-400">
                FEATURED HIGHLIGHTS
              </p>
              <p className="text-xs text-stone-300 font-light">
                Handpicked resorts, domestic tours &amp; international getaways
              </p>
            </div>

            {/* Scroll Navigation Arrows */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                className="w-8 h-8 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Previous card"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                className="w-8 h-8 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Next card"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Cards Carousel Track */}
          <div
            ref={scrollTrackRef}
            onScroll={onTrackScroll}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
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
                className="group relative flex-none w-[260px] sm:w-[280px] lg:w-[290px] rounded-2xl overflow-hidden bg-[#071324]/90 border border-white/15 shadow-xl hover:border-white/40 transition-all duration-300 cursor-pointer snap-start flex flex-col justify-between"
              >
                {/* Image Aspect Box */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-900">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="300px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071324] via-[#071324]/30 to-transparent" />

                  {/* Distinct Tour / Resort Tag */}
                  <div className="absolute top-3 left-3 z-10">
                    <TourTag category={card.category} size="sm" />
                  </div>

                  {/* Duration or Price Badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-white font-medium">
                      {card.duration}
                    </span>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-white group-hover:text-amber-200 transition-colors line-clamp-1">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[11px] text-stone-400 font-light flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                      <span className="truncate">{card.destination}</span>
                    </p>

                    <p className="mt-2 text-[11px] text-stone-300 font-light line-clamp-2 leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Starting Price and Quick Action */}
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-stone-400 block font-medium">
                        {card.category === "Resort" ? "Starting Rate" : "Package From"}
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
                  activeCardIndex === i ? "w-6 bg-white" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Quick Category Navigation Strip */}
        <div className="mt-8 pt-4 border-t border-white/10">
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => scrollTo(tab.target)}
                className="px-4 py-2 rounded-full text-xs font-medium tracking-wide bg-white/5 hover:bg-white/15 text-stone-300 hover:text-white border border-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
