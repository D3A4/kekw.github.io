import React from "react";
import ThreeDHero from "../components/ThreeDHero";
import HologramServerRack from "../components/HologramServerRack";
import VoiceAIAssistant from "../components/VoiceAIAssistant";
import LiveServerStatus from "../components/LiveServerStatus";
import AIServerRecommendation from "../components/AIServerRecommendation";
import InteractivePricing from "../components/InteractivePricing";
import QuantumSecurityDashboard from "../components/QuantumSecurityDashboard";
import AIAvatarCreator from "../components/AIAvatarCreator";
import TurkeyDataCenterMap from "../components/TurkeyDataCenterMap";
import ServicesSection from "../components/ServicesSection";
import FeaturesSection from "../components/FeaturesSection";
import TestimonialsSection from "../components/TestimonialsSection";

const HomePage = () => {
  return (
    <div className="pt-20">
      {/* 🚀 Revolutionary 3D Hero Section */}
      <ThreeDHero />
      
      {/* 🔮 DÜNYA İLKİ: 3D Hologram Server Visualization */}
      <HologramServerRack />
      
      {/* 🎙️ DÜNYA İLKİ: Voice-Controlled AI Assistant */}
      <VoiceAIAssistant />
      
      {/* 📊 Live Server Status Dashboard */}
      <LiveServerStatus />
      
      {/* ⚛️ DÜNYA İLKİ: Quantum Security Dashboard */}
      <QuantumSecurityDashboard />
      
      {/* 🤖 AI-Powered Server Recommendation */}
      <AIServerRecommendation />
      
      {/* 🧮 Interactive Pricing Calculator */}
      <InteractivePricing />
      
      {/* 🎨 DÜNYA İLKİ: AI Avatar Generator */}
      <AIAvatarCreator />
      
      {/* 🗺️ Turkey Data Center Map */}
      <TurkeyDataCenterMap />
      
      {/* Traditional Sections */}
      <ServicesSection />
      <FeaturesSection />
      <TestimonialsSection />
    </div>
  );
};

export default HomePage;