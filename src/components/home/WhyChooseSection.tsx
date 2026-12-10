"use client";

const PILLARS = [
  {
    index: "01",
    title: "Personally Inspected Stays",
    subtitle: "Verified Quality & Privacy",
    description:
      "We visit and certify every partner resort, private pool villa, and houseboat to confirm hygiene, scenic views, and hospitality standards.",
  },
  {
    index: "02",
    title: "Dedicated Private Chauffeurs",
    subtitle: "Comfortable Transfers",
    description:
      "Travel in sanitized, well-maintained air-conditioned vehicles with experienced local drivers who know every scenic route and viewpoint.",
  },
  {
    index: "03",
    title: "Direct Partner Pricing",
    subtitle: "Transparent Rates",
    description:
      "Direct contracts with properties and local logistics partners allow us to provide clear, itemized rates with zero hidden markups.",
  },
  {
    index: "04",
    title: "Direct WhatsApp Support",
    subtitle: "24/7 Dedicated Assistance",
    description:
      "Work directly with an experienced trip planner who helps coordinate your itinerary and remains reachable throughout your journey.",
  },
];

export default function WhyChooseSection() {
  return (
    <section id="why-choose-section" className="py-20 sm:py-24 bg-[#110D0E] text-white relative overflow-hidden reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-light tracking-tight text-white">
            Why Travel With <span className="font-semibold text-white">PlanRoot</span>
          </h2>
        </div>

        {/* 4-Pillar Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="relative bg-white/[0.03] border border-[#E2BC84]/15 rounded-2xl p-7 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#E2BC84]/40 hover:bg-[#610D13]/20"
            >
              <span className="font-mono text-2xl font-medium text-[#E2BC84] block mb-4">
                {pillar.index}
              </span>

              <h3 className="text-lg sm:text-xl font-medium text-white mb-1">
                {pillar.title}
              </h3>

              <p className="text-[11px] font-medium uppercase tracking-wider text-[#B87D3B] mb-3">
                {pillar.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
