"use client";

import {
  Phone,
  Mail,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { SITE_CONFIG, createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

export default function HomeEnquirySection() {
  return (
    <section id="enquiry-section" className="py-20 sm:py-28 bg-[#FCF9F6] relative reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contacts (5 cols) */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif-luxury text-[#1F0B0E] tracking-tight leading-tight">
                Plan Your Journey With <span className="font-semibold text-[#610D13]">Our Specialists</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-600 font-light leading-relaxed">
                Whether you desire a private pool villa, a domestic holiday circuit, an international getaway, or a custom itinerary, we coordinate every detail directly on WhatsApp.
              </p>
            </div>

            {/* Direct Official Contact Directory */}
            <div className="bg-white border border-[#610D13]/12 rounded-3xl p-6 sm:p-7 shadow-sm space-y-5">
              {/* WhatsApp Item */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#610D13] text-[#E2BC84] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4 text-[#E2BC84]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                    For Enquiry: WhatsApp
                  </p>
                  <a
                    href={createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-[#1F0B0E] hover:text-[#610D13] transition-colors block mt-0.5"
                  >
                    {SITE_CONFIG.whatsappDisplay}
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Live chat assistance, package previews &amp; custom quotes
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-stone-100" />

              {/* Phone Item */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#610D13] text-[#E2BC84] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#E2BC84]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                    Direct Phone Call
                  </p>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-base font-semibold text-[#1F0B0E] hover:text-[#610D13] transition-colors block mt-0.5"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Speak directly with our senior travel specialists
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-stone-100" />

              {/* Email Item */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#610D13] text-[#E2BC84] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#E2BC84]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                    Email Inquiries
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-base font-semibold text-[#1F0B0E] hover:text-[#610D13] transition-colors break-all block mt-0.5"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Itinerary planning and group reservations
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-stone-100" />

              {/* Instagram Item */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#610D13] text-[#E2BC84] flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-4 h-4 text-[#E2BC84]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                    Instagram &amp; Social
                  </p>
                  <a
                    href={SITE_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#1F0B0E] hover:text-[#610D13] transition-colors block mt-0.5"
                  >
                    @planroottravels
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Daily travel stories and destination previews
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: The Main WhatsApp Enquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <EnquiryForm
              formTitle="Plan Your Dream Journey"
              formSubtitle="Tell us about your ideal holiday, honeymoon, or custom trip, and our team will craft a personalized itinerary within your budget."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
