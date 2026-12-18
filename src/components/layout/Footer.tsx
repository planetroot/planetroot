"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { SITE_CONFIG, createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = 2026;

  if (pathname === "/admin/login") {
    return null;
  }

  return (
    <footer className="bg-[#F2EDE6] text-[#1A1614] border-t border-[#1A1614]/13 pt-14 pb-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#1A1614]/13">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/#home"
              className="inline-block transition-opacity hover:opacity-85 cursor-pointer"
            >
              <Image
                src="/images/planroot-logo.png"
                alt="PLANROOT — Beyond Borders"
                width={200}
                height={48}
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-[14px] text-[#4A443E] font-normal leading-relaxed max-w-sm">
              Crafting bespoke luxury journeys for the discerning traveler. Your gateway to the soul of God&apos;s Own Country and beyond.
            </p>

            <div className="pt-1">
              <a
                href={createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#1A1614] hover:bg-[#610D13] text-[#FBF7F2] text-[13px] font-medium transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Experiences */}
          <div className="lg:col-span-2 lg:col-start-6 space-y-3">
            <h4 className="text-[13px] font-semibold text-[#1A1614]">Experiences</h4>
            <ul className="space-y-2.5 text-[14px] text-[#4A443E]">
              <li>
                <Link href="/#featured-resorts-section" className="hover:text-[#1A1614] hover:underline underline-offset-4">
                  Featured Resorts
                </Link>
              </li>
              <li>
                <Link href="/#budget-resorts-section" className="hover:text-[#1A1614] hover:underline underline-offset-4">
                  Budget Resorts
                </Link>
              </li>
              <li>
                <Link href="/#packages-section" className="hover:text-[#1A1614] hover:underline underline-offset-4">
                  Domestic Tours
                </Link>
              </li>
              <li>
                <Link href="/#packages-section" className="hover:text-[#1A1614] hover:underline underline-offset-4">
                  International Tours
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[13px] font-semibold text-[#1A1614]">PlanRoot</h4>
            <ul className="space-y-2.5 text-[14px] text-[#4A443E]">
              <li>
                <Link href="/stays" className="hover:text-[#1A1614] hover:underline underline-offset-4">
                  All Resorts &amp; Stays
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#1A1614] hover:underline underline-offset-4">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#1A1614] hover:underline underline-offset-4">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#1A1614] hover:underline underline-offset-4">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[13px] font-semibold text-[#1A1614]">Direct Desk</h4>
            <ul className="space-y-2.5 text-[14px] text-[#4A443E]">
              <li>
                <a
                  href={createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#610D13] transition-colors"
                >
                  WhatsApp: {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-[#1A1614] transition-colors">
                  Phone: {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#1A1614] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#4A443E]">
          <p>&copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.</p>
          <p className="text-[#6B635B]">PlanRoot Travels &middot; Beyond Borders</p>
        </div>
      </div>
    </footer>
  );
}
