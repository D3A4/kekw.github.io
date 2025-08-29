import React from "react";
import ThreeDHero from "../components/ThreeDHero";
import LiveServerStatus from "../components/LiveServerStatus";
import AIServerRecommendation from "../components/AIServerRecommendation";
import InteractivePricing from "../components/InteractivePricing";
import TurkeyDataCenterMap from "../components/TurkeyDataCenterMap";
import ServicesSection from "../components/ServicesSection";
import FeaturesSection from "../components/FeaturesSection";
import TestimonialsSection from "../components/TestimonialsSection";

const HomePage = () => {
  return (
    <div className="pt-20">
      {/* Revolutionary 3D Hero Section */}
      <ThreeDHero />
      
      {/* Live Server Status Dashboard */}
      <LiveServerStatus />
      
      {/* AI-Powered Server Recommendation */}
      <AIServerRecommendation />
      
      {/* Interactive Pricing Calculator */}
      <InteractivePricing />
      
      {/* Turkey Data Center Map */}
      <TurkeyDataCenterMap />
      
      {/* Traditional Sections */}
      <ServicesSection />
      <FeaturesSection />
      <TestimonialsSection />
    </div>
  );
};

export default HomePage;