"use client";

import { Star, CheckCircle, Quote, ArrowRight } from "lucide-react";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

const REVIEWS = [
  {
    id: "rev-1",
    author: "Anjali & Rohan",
    location: "Kochi, Kerala",
    trip: "Munnar Honeymoon Escape",
    rating: 5,
    avatarColor: "bg-amber-600",
    initial: "A",
    text: "Our 4-day honeymoon in Munnar was seamless! The private planter bungalow and sunrise at Kolukkumalai arranged by Planet Root exceeded all our expectations. Having our coordinator reachable on WhatsApp made everything stress-free.",
    colSpan: "lg:col-span-7",
  },
  {
    id: "rev-2",
    author: "Dr. Praveen Menon",
    location: "Bangalore",
    trip: "Wayanad Pool Villa Retreat",
    rating: 5,
    avatarColor: "bg-emerald-600",
    initial: "P",
    text: "The rainforest infinity pool villa in Wayanad was private, spotless, and breathtaking. No surprise charges, true partner rates, and genuine hospitality.",
    colSpan: "lg:col-span-5",
  },
  {
    id: "rev-3",
    author: "Kavita Sharma",
    location: "Mumbai",
    trip: "Kashmir Paradise Valley",
    rating: 5,
    avatarColor: "bg-sky-600",
    initial: "K",
    text: "The Dal Lake private houseboat and Gulmarg gondola transfers were planned with zero waiting time. Clean sanitized car, courteous chauffeur, and genuine care throughout.",
    colSpan: "lg:col-span-4",
  },
  {
    id: "rev-4",
    author: "Faisal & Sarah",
    location: "Dubai, UAE",
    trip: "Maldives Overwater Getaway",
    rating: 5,
    avatarColor: "bg-indigo-600",
    initial: "F",
    text: "Booked our Maldives overwater anniversary escape through Planet Root. Flawless seaplane connection and sandbank dinner. Outstanding coordination from start to finish!",
    colSpan: "lg:col-span-4",
  },
  {
    id: "rev-5",
    author: "Vikram & Priya",
    location: "Chennai",
    trip: "Bali Romantic Escape",
    rating: 5,
    avatarColor: "bg-rose-600",
    initial: "V",
    text: "Ubud jungle villa with infinity pool was incredible. Our private driver was punctual, knowledgeable, and respectful. Will definitely book our next international tour with them.",
    colSpan: "lg:col-span-4",
  },
];

export default function ReviewsBentoSection() {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <section id="reviews-section" className="py-20 sm:py-28 bg-[#040d1a] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wider text-amber-300 mb-4 backdrop-blur-md">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-white">4.9 / 5.0 Rated by Travelers</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-sans font-light tracking-tight text-white leading-tight">
            Loved by Travelers <span className="font-semibold text-white">Across the World</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-300 font-light leading-relaxed">
            Real feedback from guests who booked their luxury resorts, domestic circuits, and international journeys through Planet Root Travels.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className={`${review.colSpan} relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 bg-[#071324]/90 border border-white/10 hover:border-white/30 transition-all duration-300 shadow-xl flex flex-col justify-between group`}
            >
              <div>
                {/* Top Row: Stars + Verified Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                    <CheckCircle className="w-3 h-3 text-emerald-400" />
                    <span>Verified Guest</span>
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {/* Bottom Author Row */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div
                  className={`w-9 h-9 rounded-full ${review.avatarColor} text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-md`}
                >
                  {review.initial}
                </div>

                <div className="overflow-hidden">
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">
                    {review.author}
                  </p>
                  <p className="text-[11px] text-stone-400 font-light truncate">
                    {review.trip} • <span className="text-stone-500">{review.location}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => openEnquiryModal({ destination: "Anywhere" })}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-stone-200 text-black font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl hover:scale-105 cursor-pointer"
          >
            <span>Plan Your Getaway With Us</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
