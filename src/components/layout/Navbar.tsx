"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { createWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/config/site";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

const NAV_LINKS = [
  { label: "Destinations", href: "/#destinations-section", targetId: "destinations-section" },
  { label: "Resorts", href: "/#featured-resorts-section", targetId: "featured-resorts-section" },
  { label: "Packages", href: "/#packages-section", targetId: "packages-section" },
  { label: "About", href: "/#about-section", targetId: "about-section" },
  { label: "Contact", href: "/#enquiry-section", targetId: "enquiry-section" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const router = useRouter();
  const { openEnquiryModal } = useEnquiryModal();
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Accurate scroll-spy on homepage & route matching on subpages
  useEffect(() => {
    if (pathname !== "/") {
      if (pathname.startsWith("/stays")) setActiveSection("featured-resorts-section");
      else if (pathname.startsWith("/packages")) setActiveSection("packages-section");
      else if (pathname.startsWith("/about")) setActiveSection("about-section");
      else if (pathname.startsWith("/contact")) setActiveSection("enquiry-section");
      else setActiveSection("");
      return;
    }

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      const sections = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.targetId);
        return {
          id: link.targetId,
          top: el ? el.offsetTop : Number.MAX_SAFE_INTEGER,
        };
      })
        .filter((s) => s.top < Number.MAX_SAFE_INTEGER)
        .sort((a, b) => a.top - b.top);

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].top <= scrollPos) {
          setActiveSection(sections[i].id);
          return;
        }
      }
      setActiveSection("home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (pathname === "/") {
      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    } else {
      router.push(targetId === "home" ? "/" : `/#${targetId}`);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#1C0408]/92 backdrop-blur-xl border-b border-[#E2BC84]/15 text-white py-3 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "home")}
              className="flex items-center transition-opacity duration-300 hover:opacity-85 py-0.5 cursor-pointer"
            >
              <Image
                src="/images/planroot-logo-light.png"
                alt="PlanRoot Travels"
                width={220}
                height={52}
                priority
                className="h-9 sm:h-11 w-auto object-contain drop-shadow-sm"
              />
            </Link>

            {/* Desktop Minimal Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.targetId;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.targetId)}
                    className={`text-xs tracking-wider uppercase transition-all duration-200 relative py-1 cursor-pointer font-medium ${
                      isActive
                        ? "text-[#E2BC84] font-semibold"
                        : "text-stone-300/85 hover:text-[#E2BC84]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E2BC84] rounded-full animate-fadeIn" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Side: Dual Actions (WhatsApp + Enquire Now) */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E2BC84]/30 hover:border-[#E2BC84] text-white hover:bg-[#E2BC84] hover:text-[#1C0408] text-xs font-medium tracking-wider transition-all duration-300 shadow-xs cursor-pointer"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => openEnquiryModal({})}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E2BC84] hover:bg-white text-[#1C0408] text-xs font-semibold tracking-wider uppercase transition-all shadow-md cursor-pointer"
              >
                <span>For Enquiry</span>
              </button>
            </div>

            {/* Mobile Minimal Button & Hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-medium px-3 py-1.5 rounded-full border border-[#E2BC84]/35 text-white hover:bg-[#E2BC84] hover:text-[#1C0408] flex items-center gap-1.5 transition-all"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-stone-200 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#1C0408] text-white min-h-[100dvh]">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2BC84]/15 bg-black/30">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "home")}
              className="py-0.5 cursor-pointer"
            >
              <Image
                src="/images/planroot-logo-light.png"
                alt="PlanRoot Travels"
                width={190}
                height={44}
                className="h-9 w-auto object-contain drop-shadow-sm"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-stone-300 hover:text-white hover:bg-white/10 rounded-md cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 overflow-y-auto px-6 py-8 space-y-4">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.targetId;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.targetId)}
                  className={`block text-base tracking-wide uppercase transition-colors font-medium py-2 border-b border-white/10 ${
                    isActive ? "text-[#E2BC84] font-semibold" : "text-stone-300/85 hover:text-[#E2BC84]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-6 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-[#E2BC84] text-[#1C0408] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors hover:bg-white"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1C0408]" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEnquiryModal({});
                }}
                className="w-full py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#E2BC84]/35 transition-colors cursor-pointer"
              >
                <span>For Enquiry</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
