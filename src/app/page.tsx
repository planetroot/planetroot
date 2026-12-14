import HeroSection from "@/components/home/HeroSection";
import DestinationsSection from "@/components/home/DestinationsSection";
import ResortDiscoverySection from "@/components/home/ResortDiscoverySection";
import BudgetResortsSection from "@/components/home/BudgetResortsSection";
import TourPackagesSection from "@/components/home/TourPackagesSection";
import GetawayCtaSection from "@/components/home/GetawayCtaSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import ResortGallerySection from "@/components/home/ResortGallerySection";
import AboutSection from "@/components/home/AboutSection";
import HomeEnquirySection from "@/components/home/HomeEnquirySection";

export default function HomePage() {
  return (
    <div className="bg-[#FBF7F2] text-[#1A1614]">
      {/* 1. Editorial Photo Hero + Integrated Finder & Category Strip */}
      <HeroSection />

      {/* 2. Holiday Destinations Grid/Carousel */}
      <DestinationsSection />

      {/* 3. Featured Resorts & Villas Row */}
      <ResortDiscoverySection />

      {/* 4. Budget Resorts Row */}
      <BudgetResortsSection />

      {/* 5. Tour Packages Editorial Cards */}
      <TourPackagesSection />

      {/* 6. Split Dark Custom Travel Desk Banner */}
      <GetawayCtaSection />

      {/* 7. Gallery Section */}
      <ResortGallerySection />

      {/* 8. Why PlanRoot & Stays/Tours Directory Band */}
      <WhyChooseSection />

      {/* 9. About PlanRoot Travels */}
      <AboutSection />

      {/* 10. Direct Contact & Enquiry Form */}
      <HomeEnquirySection />
    </div>
  );
}
