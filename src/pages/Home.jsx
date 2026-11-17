import React from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import PillarsSection from "@/components/landing/PillarsSection";
import AreasSection from "@/components/landing/AreasSection";
import ServicesSection from "@/components/landing/ServicesSection";
import MethodSection from "@/components/landing/MethodSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import ConversionSection from "@/components/landing/ConversionSection";
import ConversionDock from "@/components/landing/ConversionDock";
import WhatsAppButton from "@/components/landing/WhatsAppButton";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F2F0E9]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PillarsSection />
      <AreasSection />
      <ServicesSection />
      <MethodSection />
      <TestimonialsSection />
      <ConversionSection />
      <Footer />
      <ConversionDock />
      <WhatsAppButton />
    </div>
  );
}
