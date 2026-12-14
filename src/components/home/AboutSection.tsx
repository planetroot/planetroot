"use client";

import Image from "next/image";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

export default function AboutSection() {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <section
      id="about-section"
      className="py-14 sm:py-20 bg-[#FBF7F2] text-[#1A1614] border-t border-[#1A1614]/13"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Clean Editorial Photo (6 cols) */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[16px] bg-[#E4DACC]">
              <Image
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85"
                alt="Verified resort architecture curated by PlanRoot Travels"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Direct Human Copy (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#610D13]">
                About PlanRoot Travels
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-light tracking-[-0.03em] text-[#1A1614] leading-[1.14]">
                Curated resorts, budget stays, and honest travel planning.
              </h2>
            </div>

            <div className="space-y-3 text-[15px] text-[#4A443E] leading-relaxed">
              <p>
                PlanRoot Travels arranges luxury pool villas, verified budget resorts, domestic holidays across India, and international itineraries through one direct planning desk.
              </p>
              <p>
                Before any booking is confirmed, our coordinators verify live room availability, exact room categories, private transfers, and transparent partner pricing directly on WhatsApp.
              </p>
            </div>

            {/* Clean 3-Column Service Line */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-[#1A1614]/13">
              <div>
                <p className="text-[13px] font-semibold text-[#1A1614]">Resorts &amp; Budget Stays</p>
                <p className="text-[12px] text-[#4A443E] mt-1">
                  Pool villas and vetted cottages across India
                </p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1A1614]">Domestic Circuits</p>
                <p className="text-[12px] text-[#4A443E] mt-1">
                  Kerala, Goa, Kashmir, Manali &amp; Rajasthan
                </p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1A1614]">International Trips</p>
                <p className="text-[12px] text-[#4A443E] mt-1">
                  Dubai, Maldives, Bali &amp; Southeast Asia
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openEnquiryModal({ destination: "Anywhere in the World" })}
                className="h-[44px] px-5 rounded-[10px] bg-[#610D13] hover:bg-[#7E141C] text-[#FBF7F2] text-[13px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Plan your trip</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
