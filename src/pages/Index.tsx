import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import VideoDemo from "@/components/VideoDemo";
import CTASection from "@/components/CTASection";
import FeatureGrid from "@/components/FeatureGrid";

const Index = () => {
  const handleBookDemo = () => {
    window.open('https://calendly.com/mitali-scankart/new-meeting', '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="gradient-hero min-h-screen flex flex-col">
        {/* Header */}
        <Header onBookDemo={handleBookDemo} />

        {/* Main Hero Content */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-6xl mx-auto text-center">
            {/* Hero Text */}
            <HeroSection />

            {/* Demo Video Section */}
            <VideoDemo />

            {/* CTA Section */}
            <CTASection onBookDemo={handleBookDemo} />
          </div>
        </div>

        {/* Features Grid */}
        <FeatureGrid />
      </div>
    </div>
  );
};

export default Index;