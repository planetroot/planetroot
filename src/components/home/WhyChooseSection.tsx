"use client";

import { useState } from "react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

const PILLARS = [
  {
    index: "01",
    title: "Inspected properties",
    description:
      "Every featured resort, private villa, and budget stay is checked for room hygiene, views, and host reliability.",
  },
  {
    index: "02",
    title: "Private vehicles & drivers",
    description:
      "Clean air-conditioned vehicles with experienced regional drivers who know hill routes, viewpoints, and timing.",
  },
  {
    index: "03",
    title: "Direct partner tariffs",
    description:
      "Contracted property rates mean clear itemized quotes upfront—whether for pool villas or budget cottages.",
  },
  {
    index: "04",
    title: "Dedicated WhatsApp desk",
    description:
      "Speak directly with the coordinator managing your dates, room categories, and on-trip assistance.",
  },
];

const DIRECTORY_TABS = [
  {
    id: "resorts",
    label: "Featured Resorts",
    items: [
      { place: "Wayanad", meta: "Pool villas & forest retreats" },
      { place: "Munnar", meta: "Tea estate bungalows" },
      { place: "Alleppey", meta: "Backwater heritage villas" },
      { place: "Goa", meta: "Coastal & boutique villas" },
      { place: "Kumarakom", meta: "Lakefront suites" },
      { place: "Thekkady", meta: "Spice reserve lodges" },
      { place: "Coorg", meta: "Coffee plantation villas" },
      { place: "Vagamon", meta: "Private hillside chalets" },
      { place: "Kovalam", meta: "Cliffside sea stays" },
      { place: "Kashmir", meta: "Dal Lake & Gulmarg stays" },
    ],
  },
  {
    id: "budget",
    label: "Budget Resorts",
    items: [
      { place: "Wayanad", meta: "Plantation cottages from ₹3,800" },
      { place: "Munnar", meta: "Cardamom valley stays from ₹3,500" },
      { place: "Manali", meta: "Alpine timber cabins from ₹4,200" },
      { place: "Goa", meta: "South Goa patio rooms from ₹4,800" },
      { place: "Vagamon", meta: "Meadow cottages" },
      { place: "Thekkady", meta: "Family hillside rooms" },
      { place: "Kodaikanal", meta: "Cozy forest cabins" },
      { place: "Ooty", meta: "Garden hill stays" },
      { place: "Coorg", meta: "Budget coffee estates" },
      { place: "Varkala", meta: "Cliff-walk boutique rooms" },
    ],
  },
  {
    id: "domestic",
    label: "Domestic Tours",
    items: [
      { place: "Kerala Circuit", meta: "Munnar, Thekkady & Alleppey" },
      { place: "Kashmir", meta: "Srinagar, Gulmarg & Pahalgam" },
      { place: "Manali & Kullu", meta: "Atal Tunnel & alpine valleys" },
      { place: "Rajasthan", meta: "Jaipur, Udaipur & Jodhpur" },
      { place: "Goa", meta: "Coastal stays & private transfers" },
      { place: "Wayanad", meta: "Weekend rainforest escapes" },
      { place: "Himachal", meta: "Shimla & Manali road trips" },
      { place: "Golden Triangle", meta: "Delhi, Agra & Jaipur" },
      { place: "Andaman", meta: "Beach & island circuits" },
      { place: "Northeast", meta: "Custom family itineraries" },
    ],
  },
  {
    id: "international",
    label: "International",
    items: [
      { place: "Dubai", meta: "Palm Jumeirah & desert stays" },
      { place: "Maldives", meta: "Overwater & beach pool villas" },
      { place: "Bali", meta: "Ubud jungle pools & Uluwatu" },
      { place: "Thailand", meta: "Phuket, Krabi & Koh Samui" },
      { place: "Vietnam", meta: "Ha Long Bay & Hoi An" },
      { place: "Singapore", meta: "Family city & resort stays" },
      { place: "Sri Lanka", meta: "Tea country & coastal villas" },
      { place: "Malaysia", meta: "Langkawi & Kuala Lumpur" },
      { place: "Malaysia & Singapore", meta: "Twin-country itineraries" },
      { place: "Custom Global", meta: "Tailored route planning" },
    ],
  },
];

export default function WhyChooseSection() {
  const [activeTab, setActiveTab] = useState("resorts");
  const { openEnquiryModal } = useEnquiryModal();
  const currentTab = DIRECTORY_TABS.find((t) => t.id === activeTab) || DIRECTORY_TABS[0];

  return (
    <section
      id="why-choose-section"
      className="py-12 sm:py-16 bg-[#F2EDE6] text-[#1A1614] border-t border-[#1A1614]/13"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top 4 Standards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 mb-12 border-b border-[#1A1614]/13">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#610D13] block">
                {pillar.index}
              </span>
              <h3 className="text-[16px] font-medium text-[#1A1614]">{pillar.title}</h3>
              <p className="text-[13px] text-[#4A443E] leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Kamaraa "Plan your next trip / Stays & tours by type" Tabbed Directory */}
        <div>
          <p className="text-[13px] text-[#4A443E]">Plan your next trip</p>
          <h2 className="text-[26px] sm:text-[30px] font-light tracking-[-0.03em] text-[#1A1614] leading-tight mt-0.5 mb-6">
            Stays &amp; circuits by destination
          </h2>

          {/* Underline Tabs */}
          <div className="flex items-center gap-6 overflow-x-auto border-b border-[#1A1614]/13 mb-8 no-scrollbar">
            {DIRECTORY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 text-[13px] font-medium whitespace-nowrap cursor-pointer border-b-2 transition-colors ${
                    isActive
                      ? "border-[#1A1614] text-[#1A1614]"
                      : "border-transparent text-[#4A443E] hover:text-[#1A1614]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 5-Column Directory Link Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-5 gap-x-6">
            {currentTab.items.map((item) => (
              <button
                key={item.place}
                type="button"
                onClick={() =>
                  openEnquiryModal({
                    destination: item.place,
                    stayType: currentTab.label,
                  })
                }
                className="group text-left cursor-pointer"
              >
                <span className="block text-[14px] font-medium text-[#1A1614] group-hover:text-[#610D13] group-hover:underline underline-offset-3">
                  {item.place}
                </span>
                <span className="block text-[12px] text-[#4A443E] mt-0.5">{item.meta}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
