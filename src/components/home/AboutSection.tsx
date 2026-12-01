"use client";

import Image from "next/image";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

export default function AboutSection() {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <section id="about-section" className="py-16 sm:py-24 bg-[#fcfbf7] overflow-hidden reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Visual (Left 6 Columns) */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85"
                alt="Architectural luxury pool resort curated by Planet Root Travels"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-103"
              />
            </div>
          </div>

          {/* Minimal Professional Composition (Right 6 Columns) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-500 mb-2">
              ABOUT US
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury text-[#040d1a] tracking-tight leading-[1.12] mb-5">
              Curated Stays &amp; <br />
              <span className="italic font-normal text-stone-700">Seamless Global Journeys.</span>
            </h2>

            <div className="space-y-3.5 text-sm sm:text-base text-stone-600 font-light leading-relaxed font-sans-luxury mb-7">
              <p>
                Planet Root Travels is a dedicated travel consultancy specializing in luxury resort reservations, curated domestic circuits, and international holiday packages.
              </p>
              <p>
                Every itinerary is thoughtfully tailored around your pace—combining handpicked private stays, reliable transfers, and direct personal coordination from first enquiry to return.
              </p>
            </div>

            {/* Clean Minimal 3-Pillar Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-stone-200/80 mb-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#040d1a]">
                  Resorts &amp; Villas
                </p>
                <p className="text-xs text-stone-500 font-light mt-1">
                  Verified luxury stays &amp; private retreats
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#040d1a]">
                  Domestic Trips
                </p>
                <p className="text-xs text-stone-500 font-light mt-1">
                  Handcrafted escapes across India
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#040d1a]">
                  International
                </p>
                <p className="text-xs text-stone-500 font-light mt-1">
                  Bespoke global holiday itineraries
                </p>
              </div>
            </div>

            {/* Minimal Signature & CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#040d1a]">
                  PLANET ROOT TRAVELS
                </p>
                <p className="text-xs text-stone-500 mt-0.5">Beyond Borders</p>
              </div>

              <button
                type="button"
                onClick={() => openEnquiryModal({ destination: "Anywhere in the World" })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#040d1a] hover:bg-black text-white text-xs font-medium uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Plan Your Trip</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
