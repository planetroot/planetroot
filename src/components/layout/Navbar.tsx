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
  { label: "Budget Stays", href: "/#budget-resorts-section", targetId: "budget-resorts-section" },
  { label: "Packages", href: "/#packages-section", targetId: "packages-section" },
  { label: "About", href: "/#about-section", targetId: "about-section" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeActiveSection, setHomeActiveSection] = useState("home");
  const pathname = usePathname();
  const router = useRouter();
  const { openEnquiryModal } = useEnquiryModal();
  const whatsappUrl = createWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  const activeSection =
    pathname !== "/"
      ? pathname.startsWith("/stays")
        ? "featured-resorts-section"
        : pathname.startsWith("/packages")
        ? "packages-section"
        : pathname.startsWith("/about")
        ? "about-section"
        : ""
      : homeActiveSection;

  useEffect(() => {
    if (pathname !== "/") return;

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
          setHomeActiveSection(sections[i].id);
          return;
        }
      }
      setHomeActiveSection("home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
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
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    } else {
      router.push(targetId === "home" ? "/" : `/#${targetId}`);
    }
  };

  return (
    <>
      <header className="sticky top-0 left-0 right-0 z-40 h-[72px] sm:h-[76px] bg-[#FBF7F2]/96 backdrop-blur-md border-b border-[#1A1614]/13 text-[#1A1614] flex items-center">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            {/* Left Group: Brand Logo + Inline Navigation Links */}
            <div className="flex items-center gap-6 xl:gap-8">
              <Link
                href="/"
                onClick={(e) => handleNavClick(e, "home")}
                className="flex items-center shrink-0 transition-opacity hover:opacity-85 cursor-pointer"
              >
                <Image
                  src="/images/planroot-logo.png"
                  alt="PlanRoot Travels"
                  width={200}
                  height={48}
                  priority
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </Link>

              <nav className="hidden lg:flex items-center gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.targetId;
                  if (pathname === "/admin/login") {
    return null;
  }

  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.targetId)}
                      className={`text-[14px] font-medium px-3 py-2 rounded-[10px] transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? "bg-[#F2EDE6] text-[#610D13]"
                          : "text-[#1A1614] hover:bg-[#F2EDE6]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right Actions (Desktop) */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-medium text-[#1A1614] hover:text-[#610D13] px-2.5 py-2 rounded-[10px] hover:bg-[#F2EDE6] transition-colors cursor-pointer"
              >
                WhatsApp desk
              </a>

              <button
                type="button"
                onClick={() => openEnquiryModal({})}
                className="h-[44px] pl-4 pr-1.5 rounded-[12px] bg-[#FBF7F2] border border-[#DED5C9] hover:border-[#1A1614]/35 text-[#1A1614] text-[13px] font-medium inline-flex items-center gap-3 transition-colors cursor-pointer"
              >
                <span>For Enquiry</span>
                <span className="w-8 h-8 rounded-[8px] bg-[#610D13] text-[#FBF7F2] flex items-center justify-center">
                  <WhatsAppIcon className="w-4 h-4 text-[#FBF7F2]" />
                </span>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3 rounded-[10px] border border-[#DED5C9] bg-[#FBF7F2] text-[#1A1614] text-xs font-medium inline-flex items-center gap-1.5"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="h-9 w-9 rounded-[10px] border border-[#DED5C9] bg-[#FBF7F2] text-[#1A1614] inline-flex items-center justify-center hover:bg-[#F2EDE6] transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FBF7F2] text-[#1A1614] min-h-[100dvh]">
          <div className="flex items-center justify-between px-4 h-[72px] border-b border-[#1A1614]/13">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "home")}
              className="py-0.5 cursor-pointer"
            >
              <Image
                src="/images/planroot-logo.png"
                alt="PlanRoot Travels"
                width={180}
                height={42}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="h-9 w-9 rounded-[10px] border border-[#DED5C9] text-[#1A1614] inline-flex items-center justify-center cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.targetId;
              if (pathname === "/admin/login") {
    return null;
  }

  return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.targetId)}
                  className={`block text-[15px] font-medium px-3.5 py-3 rounded-[10px] transition-colors ${
                    isActive
                      ? "bg-[#F2EDE6] text-[#610D13]"
                      : "text-[#1A1614] hover:bg-[#F2EDE6]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-6 mt-4 border-t border-[#1A1614]/13 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEnquiryModal({});
                }}
                className="w-full h-11 rounded-[10px] bg-[#610D13] hover:bg-[#7E141C] text-[#FBF7F2] font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>For Enquiry</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 rounded-[10px] bg-[#FFFDFA] border border-[#DED5C9] text-[#1A1614] font-medium text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
