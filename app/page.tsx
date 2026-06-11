"use client";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import ConditionsSection from "@/components/ConditionsSection";
import ServicesSection from "@/components/ServicesSection";
import JourneyAndStats from "@/components/JourneyAndStats";
import StoriesAndResources from "@/components/StoriesAndResources";
import FaqAndContact from "@/components/FaqAndContact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navigation />
      <Hero />
      <TrustSection />
      <ConditionsSection />
      <ServicesSection />
      <JourneyAndStats />
      <StoriesAndResources />
      <FaqAndContact />
      <Footer />
    </main>
  );
}
