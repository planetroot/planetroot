"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Search,
  Globe2,
  Map,
  Building2,
  BadgeIndianRupee,
  Heart,
  SlidersHorizontal,
  ArrowRight,
} from "lucide-react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

const HERO_SLIDES = [
  {
    tag: "Hill stays & villas",
    title: "Beyond borders.",
    subtitle: "Private pool villas, budget hill cottages, and curated tours across India and abroad.",
    ctaLabel: "Explore stays",
    targetId: "featured-resorts-section",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=85",
    alt: "Hillside luxury infinity pool sanctuary curated by PlanRoot Travels",
  },
  {
    tag: "Backwaters",
    title: "Slow days on the backwaters",
    subtitle: "Verified heritage lake villas and private Kettuvallam cruises in Alleppey.",
    ctaLabel: "See Kerala stays",
    targetId: "destinations-section",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=85",
    alt: "Serene Kerala backwaters houseboat and coconut palms",
  },
  {
    tag: "Beach & islands",
    title: "Long weekends by the sea",
    subtitle: "Handpicked coastal stays in Goa, overwater villas in Maldives, and cliff resorts in Bali.",
    ctaLabel: "See holiday packages",
    targetId: "packages-section",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1920&q=85",
    alt: "Turquoise lagoon and teak overwater villa walkway",
  },
  {
    tag: "Budget stays",
    title: "Honest stays on any budget",
    subtitle: "Clean, inspected mountain cabins and estate cottages with direct partner pricing.",
    ctaLabel: "See budget resorts",
    targetId: "budget-resorts-section",
    image:
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1920&q=85",
    alt: "Warm alpine timber cottage stay in forested mountains",
  },
];

const CATEGORY_STRIP = [
  { label: "International Packages", icon: Globe2, targetId: "packages-section" },
  { label: "Domestic Trips", icon: Map, targetId: "packages-section" },
  { label: "Featured Resorts", icon: Building2, targetId: "featured-resorts-section" },
  { label: "Budget Resorts", icon: BadgeIndianRupee, targetId: "budget-resorts-section" },
  { label: "Honeymoon Specials", icon: Heart, targetId: "packages-section" },
  { label: "Custom Plan", icon: SlidersHorizontal, targetId: "enquiry-modal" },
];

const DEST_OPTIONS = [
  "Kerala",
  "Goa",
  "Dubai",
  "Kashmir",
  "Manali",
  "Rajasthan",
  "Maldives",
  "Bali",
];

const STAY_TYPE_OPTIONS = [
  "Resorts & Pool Villas",
  "Budget Resorts",
  "Domestic Trips",
  "International Packages",
  "Honeymoon Specials",
  "Custom Plan",
];

export default function HeroSection() {
  const { openEnquiryModal } = useEnquiryModal();
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedDest, setSelectedDest] = useState("Kerala");
  const [selectedType, setSelectedType] = useState("Resorts & Pool Villas");
  const [selectedBudget, setSelectedBudget] = useState("₹5,000 – ₹15,000");

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const handleFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openEnquiryModal({
      destination: selectedDest,
      tripType: selectedType,
      budget: selectedBudget,
      budgetBasis: "Per Night",
    });
  };

  const current = HERO_SLIDES[activeSlide];

  return (
    <section id="home" className="bg-[#FBF7F2] text-[#1A1614]">
      {/* Rounded Full-Bleed Editorial Photo Showcase (Kamaraa Style) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6">
        <div className="relative h-[430px] sm:h-[490px] w-full rounded-[16px] overflow-hidden bg-[#1A1614]">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === activeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, 1440px"
                className="object-cover object-center"
              />
            </div>
          ))}

          {/* Directional Dark Gradient Scrim Matching Kamaraa */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(20,16,14,0.68) 0%, rgba(20,16,14,0.34) 48%, rgba(20,16,14,0.08) 76%), linear-gradient(180deg, rgba(20,16,14,0.12) 0%, rgba(20,16,14,0.22) 45%, rgba(20,16,14,0.86) 100%)",
            }}
          />

          {/* Bottom-Left Slide Editorial Copy */}
          <div className="relative z-10 h-full flex flex-col justify-end px-5 sm:px-10 lg:px-12 pb-24 sm:pb-28">
            <div className="max-w-2xl">
              <span className="inline-block rounded-[8px] bg-[#FBF7F2] px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#610D13] mb-3">
                {current.tag}
              </span>

              <h1 className="text-[30px] sm:text-[46px] lg:text-[54px] font-light tracking-[-0.035em] leading-[1.06] text-[#FBF7F2]">
                {current.title}
              </h1>

              <p className="mt-2 sm:mt-3 text-xs sm:text-[15px] text-[#FBF7F2]/85 font-normal max-w-xl leading-relaxed line-clamp-2">
                {current.subtitle}
              </p>

              <button
                type="button"
                onClick={() => scrollTo(current.targetId)}
                className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FBF7F2] underline underline-offset-[5px] decoration-[#FBF7F2]/60 hover:decoration-[#E2BC84] cursor-pointer transition-colors"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Slide Dash Indicators (Top Right on Mobile, Bottom Right above Search on Desktop) */}
          <div className="absolute right-5 top-5 sm:top-auto sm:right-10 sm:bottom-24 z-20 flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.tag}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`h-[4px] rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlide
                    ? "w-[22px] bg-[#FBF7F2]"
                    : "w-[8px] bg-[#FBF7F2]/55 hover:bg-[#FBF7F2]/80"
                }`}
              />
            ))}
          </div>

          {/* Floating Finder Bar — Desktop & Tablet */}
          <form
            onSubmit={handleFinderSubmit}
            className="hidden md:flex absolute left-6 right-6 bottom-5 z-20 max-w-[960px] mx-auto bg-[#FBF7F2] rounded-[14px] shadow-[0_14px_38px_rgba(20,16,14,0.24)] border border-[#1A1614]/10 p-1.5 items-center"
          >
            <div className="flex-1 grid grid-cols-3 divide-x divide-[#1A1614]/13">
              {/* WHERE */}
              <div className="px-4 py-1.5">
                <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A443E] mb-0.5">
                  Where
                </label>
                <select
                  value={selectedDest}
                  onChange={(e) => setSelectedDest(e.target.value)}
                  className="w-full bg-transparent text-[13px] font-medium text-[#1A1614] outline-none cursor-pointer"
                >
                  {DEST_OPTIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* TYPE */}
              <div className="px-4 py-1.5">
                <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A443E] mb-0.5">
                  Trip Type
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-transparent text-[13px] font-medium text-[#1A1614] outline-none cursor-pointer"
                >
                  {STAY_TYPE_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* BUDGET */}
              <div className="px-4 py-1.5">
                <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A443E] mb-0.5">
                  Budget
                </label>
                <select
                  value={selectedBudget}
                  onChange={(e) => setSelectedBudget(e.target.value)}
                  className="w-full bg-transparent text-[13px] font-medium text-[#1A1614] outline-none cursor-pointer"
                >
                  <option value="Under ₹5,000">Under ₹5,000 / night</option>
                  <option value="₹5,000 – ₹15,000">₹5,000 – ₹15,000 / night</option>
                  <option value="₹15,000+">₹15,000+ Luxury</option>
                  <option value="Flexible">Open / Flexible</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="shrink-0 h-[48px] px-6 rounded-[10px] bg-[#610D13] hover:bg-[#7E141C] text-[#FBF7F2] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Enquire</span>
            </button>
          </form>

          {/* Compact Mobile Finder Pill */}
          <div className="md:hidden absolute left-4 right-4 bottom-4 z-20">
            <button
              type="button"
              onClick={() => openEnquiryModal({})}
              className="w-full h-[56px] px-3 rounded-[14px] bg-[#FBF7F2] shadow-lg border border-[#1A1614]/10 flex items-center gap-3 text-left cursor-pointer"
            >
              <span className="w-9 h-9 rounded-[10px] bg-[#610D13] text-[#FBF7F2] flex items-center justify-center shrink-0">
                <Search className="w-4 h-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold text-[#1A1614] leading-tight">
                  Plan a stay or holiday
                </span>
                <span className="block text-[11px] text-[#4A443E] truncate">
                  Destination · stay category · guests
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Service & Stay Category Strip (Kamaraa Pattern) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-3 border-b border-[#1A1614]/13">
        <div className="flex items-center justify-between sm:justify-start gap-6 sm:gap-9 overflow-x-auto no-scrollbar py-1">
          {CATEGORY_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.targetId === "enquiry-modal") {
                    openEnquiryModal({ destination: "Custom Plan" });
                  } else {
                    scrollTo(item.targetId);
                  }
                }}
                className="group shrink-0 inline-flex items-center gap-2 py-3.5 text-[12px] sm:text-[13px] font-medium text-[#4A443E] hover:text-[#1A1614] border-b-2 border-transparent hover:border-[#610D13] transition-all cursor-pointer whitespace-nowrap"
              >
                <Icon className="w-4 h-4 text-[#4A443E] group-hover:text-[#610D13] transition-colors" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
