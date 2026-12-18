import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { EXPERIENCES } from "@/data/experiences";

export const metadata: Metadata = {
  title: "Travel Experiences & Holiday Themes | PLANROOT",
  description:
    "Explore bespoke holiday experiences with PlanRoot: private rainforest pool villas, authentic Ayurvedic therapies, mountain treks, backwater houseboats, and coastal retreats.",
};

export default function ExperiencesPage() {
  return (
    <div className="pt-10 sm:pt-14 pb-20 bg-[#F2EDE6] text-[#1A1614] min-h-screen">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#610D13] block mb-2">
            Curated Travel Experiences
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif-luxury text-[#1A1614] tracking-tight">
            Distinctive Ways to Travel
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4A443E] font-light leading-relaxed">
            From secluded rainforest pool villas and restorative Ayurvedic treatments to private backwater cruises and highland plantation walks.
          </p>
          <div className="divider-luxury w-28 mx-auto mt-6" />
        </div>
      </section>

      {/* Editorial Experiences List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {EXPERIENCES.map((exp, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <article
              key={exp.id}
              className="bg-[#FFFDFA] border border-[#E4DACC] rounded-[16px] overflow-hidden shadow-xs transition-all"
            >
              <div className={`grid grid-cols-1 lg:grid-cols-12 items-center ${isEven ? "lg:flex-row-reverse" : ""}`}>
                {/* Visual */}
                <div className={`lg:col-span-7 relative aspect-16/10 lg:aspect-auto lg:h-[460px] overflow-hidden ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-[7px] bg-[#F2EDE6]/95 text-[#610D13]">
                      {exp.feeling}
                    </span>
                  </div>
                </div>

                {/* Editorial Text */}
                <div className={`lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B87D3B] mb-2">
                    {exp.idealLocation}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif-luxury text-[#1A1614] mb-2">
                    {exp.title}
                  </h2>
                  <p className="text-sm font-medium text-[#610D13] mb-4">
                    “{exp.tagline}”
                  </p>
                  <p className="text-sm text-[#4A443E] leading-relaxed mb-6">
                    {exp.editorialText}
                  </p>

                  {/* Sensations */}
                  <div className="space-y-2 mb-7">
                    <span className="text-[10px] uppercase font-semibold tracking-wider text-[#6B635B] block mb-1">
                      Experience Highlights:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {exp.keySensations.map((sens, i) => (
                        <span
                          key={i}
                          className="text-xs text-[#1A1614] bg-[#F2EDE6] border border-[#E4DACC] px-3 py-1 rounded-[8px]"
                        >
                          {sens}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Link
                      href={`/contact?experience=${encodeURIComponent(exp.title)}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#610D13] hover:bg-[#7E141C] text-[#FBF7F2] text-xs font-semibold tracking-wide transition-colors"
                    >
                      <span>Plan This Experience</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Bottom Quote Banner */}
      <section className="max-w-4xl mx-auto px-4 text-center mt-20 pt-14 border-t border-[#E4DACC]">
        <p className="text-2xl sm:text-3xl font-serif-luxury text-[#1A1614]">
          “Travel is the only purchase that enriches the human spirit forever.”
        </p>
        <p className="text-xs uppercase tracking-[0.25em] text-[#610D13] mt-4 font-semibold">
          PLANROOT — Beyond Borders.
        </p>
      </section>
    </div>
  );
}
