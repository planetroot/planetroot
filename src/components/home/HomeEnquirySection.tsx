"use client";

import { Phone, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { SITE_CONFIG, createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function HomeEnquirySection() {
  return (
    <section
      id="enquiry-section"
      className="py-14 sm:py-20 bg-[#F2EDE6] border-t border-[#1A1614]/13"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contacts (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#610D13]">
                Direct Contact
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-light tracking-[-0.03em] text-[#1A1614] leading-tight">
                Speak directly with our travel desk
              </h2>
              <p className="mt-2.5 text-[14px] text-[#4A443E] leading-relaxed">
                Share your destination, dates, and stay preference. We confirm real-time availability and send your itinerary directly on WhatsApp.
              </p>
            </div>

            <div className="bg-[#FFFDFA] border border-[#E4DACC] rounded-[16px] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-[10px] bg-[#610D13] text-[#FBF7F2] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B635B] font-semibold">
                    WhatsApp Enquiry
                  </p>
                  <a
                    href={createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-medium text-[#1A1614] hover:text-[#610D13] transition-colors block mt-0.5"
                  >
                    {SITE_CONFIG.whatsappDisplay}
                  </a>
                  <p className="text-[12px] text-[#4A443E] mt-0.5">
                    Live availability checks &amp; custom quotes
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-[#E4DACC]" />

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-[10px] bg-[#F2EDE6] text-[#1A1614] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B635B] font-semibold">
                    Phone Desk
                  </p>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-[15px] font-medium text-[#1A1614] hover:text-[#610D13] transition-colors block mt-0.5"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <p className="text-[12px] text-[#4A443E] mt-0.5">
                    Direct assistance with our trip coordinators
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-[#E4DACC]" />

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-[10px] bg-[#F2EDE6] text-[#1A1614] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B635B] font-semibold">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[15px] font-medium text-[#1A1614] hover:text-[#610D13] transition-colors break-all block mt-0.5"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="h-[1px] bg-[#E4DACC]" />

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-[10px] bg-[#F2EDE6] text-[#1A1614] flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B635B] font-semibold">
                    Instagram
                  </p>
                  <a
                    href={SITE_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] font-medium text-[#1A1614] hover:text-[#610D13] transition-colors block mt-0.5"
                  >
                    @planroottravels
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Enquiry Card (7 cols) */}
          <div className="lg:col-span-7">
            <EnquiryForm
              formTitle="Request Availability & Rates"
              formSubtitle="Complete this quick form to message your trip preferences directly on WhatsApp."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
