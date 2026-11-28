import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import PricingSection from "@/components/sections/PricingSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ProcessSection from "@/components/sections/ProcessSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactForm from "@/components/sections/ContactForm";
import ProblemsSection from "@/components/sections/ProblemsSection";
import UseCasesSection from "@/components/sections/UseCasesSection";
import FaqSection from "@/components/sections/FaqSection";
import GuidesSection from "@/components/sections/GuidesSection";

export default function Home() {
  return (
    <main id="contenido" className="relative bg-[#090909] min-h-screen">
      <Navbar />
      <HeroSection />
      <ProblemsSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ServicesSection />
      <UseCasesSection />
      <PricingSection />
      <ProcessSection />
      <AboutSection />
      <FaqSection />
      <GuidesSection />
      <ContactForm />
      <Footer />
    </main>
  );
}
