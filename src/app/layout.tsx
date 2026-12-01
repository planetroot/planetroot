import type { Metadata, Viewport } from "next";
import { Playfair_Display, Outfit, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";
import ScrollObserver from "@/components/common/ScrollObserver";
import InitialLoader from "@/components/common/InitialLoader";
import { EnquiryModalProvider } from "@/context/EnquiryModalContext";
import EnquiryModal from "@/components/forms/EnquiryModal";

export const viewport: Viewport = {
  themeColor: "#040d1a",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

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
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://planetroot.in"),
  title: {
    default: "Planet Root Travels | Luxury Resorts, Honeymoon Escapes & Tour Packages",
    template: "%s | Planet Root Travels",
  },
  description:
    "Handpicked luxury resorts, private pool villas, honeymoon packages, and curated holiday tours across Kerala, India, and abroad with direct WhatsApp booking.",
  keywords: [
    "Planet Root Travels",
    "Kerala luxury resort booking",
    "Private pool villa Kerala",
    "Wayanad resorts",
    "Munnar luxury stays",
    "Vagamon chalets",
    "Alleppey houseboats",
    "Thekkady resorts",
    "Kovalam beach villas",
    "WhatsApp travel enquiry",
    "Kerala honeymoon packages",
  ],
  authors: [{ name: "Planet Root Travels" }],
  openGraph: {
    title: "Planet Root Travels | Luxury Kerala Resorts & Curated Holidays",
    description:
      "Discover handpicked luxury resorts, private pool villas, romantic escapes, family holidays, and unforgettable travel experiences across Kerala and beyond.",
    url: "https://planetroot.in",
    siteName: "Planet Root Travels",
    images: [
      {
        url: "/images/planet-root-logo.png",
        width: 1024,
        height: 512,
        alt: "Planet Root Travels — Beyond Borders",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/images/planet-root-logo.png", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/images/planet-root-logo.png" },
    ],
    shortcut: "/images/planet-root-logo.png",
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
      className={`${playfair.variable} ${outfit.variable} ${cormorant.variable} font-sans-luxury scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#040d1a] text-[#18221d] selection:bg-white selection:text-black antialiased w-full max-w-full overflow-x-clip">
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
