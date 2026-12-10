import AmbientCanvas from "@/components/common/AmbientCanvas";
import HeroSection from "@/components/home/HeroSection";
import DestinationsSection from "@/components/home/DestinationsSection";
import ResortDiscoverySection from "@/components/home/ResortDiscoverySection";
import BudgetResortsSection from "@/components/home/BudgetResortsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import TourPackagesSection from "@/components/home/TourPackagesSection";
import GetawayCtaSection from "@/components/home/GetawayCtaSection";
import ResortGallerySection from "@/components/home/ResortGallerySection";
import AboutSection from "@/components/home/AboutSection";
import HomeEnquirySection from "@/components/home/HomeEnquirySection";

export default function HomePage() {
  return (
    <>
      {/* Nightingale Interactive Luxury Ambient Particle Canvas */}
      <AmbientCanvas />

      {/* 1. Cinematic Hero Section with Floating Showcase Cards (#home) */}
      <HeroSection />

      {/* 2. Destinations Carousel (#destinations-section) */}
      <DestinationsSection />

      {/* 3. Featured Resorts & Pool Villas Showcase (#featured-resorts-section) */}
      <ResortDiscoverySection />

      {/* 3b. Verified Budget Resorts (#budget-resorts-section) */}
      <BudgetResortsSection />

      {/* 4. Handcrafted Tour Packages with 3D Flip Itinerary Cards (#packages-section) */}
      <TourPackagesSection />

      {/* 5. Why Choose PlanRoot Benefits (#why-choose-section) */}
      <WhyChooseSection />

      {/* 6. Let's Plan Your Next Escape Stats & WhatsApp CTA */}
      <GetawayCtaSection />

      {/* 7. Resort, Villa & Tour Gallery (#resort-gallery-section) */}
      <ResortGallerySection />

      {/* 8. About PlanRoot Travels (#about-section) */}
      <AboutSection />

      {/* 9. Main WhatsApp Enquiry Form & Official Directory (#enquiry-section) */}
      <HomeEnquirySection />
    </>
  );
}
