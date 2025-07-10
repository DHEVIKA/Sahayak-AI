import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import UserTypesSection from "@/components/UserTypesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturesGrid />
      <UserTypesSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
