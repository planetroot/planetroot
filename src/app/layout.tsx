import type { Metadata, Viewport } from "next";
import { Playfair_Display, Outfit, Cormorant_Garamond, Bodoni_Moda, Poppins } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";
import ScrollObserver from "@/components/common/ScrollObserver";
import InitialLoader from "@/components/common/InitialLoader";
import { EnquiryModalProvider } from "@/context/EnquiryModalContext";
import EnquiryModal from "@/components/forms/EnquiryModal";

export const viewport: Viewport = {
  themeColor: "#F2EDE6",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const absans = localFont({
  src: "./fonts/Absans.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-absans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bodoni",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://planroot.in"),
  title: {
    default: "PlanRoot Travels | Luxury Resorts, Honeymoon Escapes & Tour Packages",
    template: "%s | PlanRoot Travels",
  },
  description:
    "Handpicked luxury resorts, private pool villas, honeymoon packages, and curated domestic & international holiday tours with direct WhatsApp booking.",
  keywords: [
    "PlanRoot Travels",
    "PlanRoot",
    "Kerala luxury resort booking",
    "Private pool villa Kerala",
    "Wayanad resorts",
    "Munnar luxury stays",
    "Vagamon chalets",
    "Alleppey houseboats",
    "Domestic tour packages",
    "International tour packages",
    "WhatsApp travel enquiry",
    "Honeymoon packages",
  ],
  authors: [{ name: "PlanRoot Travels" }],
  openGraph: {
    title: "PlanRoot Travels | Luxury Resorts & Curated Holidays",
    description:
      "Crafting bespoke luxury journeys for the discerning traveler. Discover handpicked resorts, private pool villas, domestic circuits, and international getaways.",
    url: "https://planroot.in",
    siteName: "PlanRoot Travels",
    images: [
      {
        url: "/images/planroot-logo.png",
        width: 1024,
        height: 512,
        alt: "PlanRoot Travels — Beyond Borders",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/icon.png" }],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${absans.variable} ${poppins.variable} ${playfair.variable} ${outfit.variable} ${cormorant.variable} ${bodoni.variable} font-sans-luxury scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#F2EDE6] text-[#1A1614] selection:bg-[#610D13] selection:text-[#FBF7F2] antialiased w-full max-w-full overflow-x-clip">
        <InitialLoader />
        <EnquiryModalProvider>
          <Navbar />
          <main className="flex-1 w-full max-w-full overflow-x-clip">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <EnquiryModal />
          <ScrollObserver />
        </EnquiryModalProvider>
      </body>
    </html>
  );
}
