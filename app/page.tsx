import { ConceptSection } from "@/components/ConceptSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LanguageProvider, Text } from "@/components/LanguageProvider";
import { MenuShowcase } from "@/components/MenuShowcase";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SpaceGallery } from "@/components/SpaceGallery";
import { copy } from "@/lib/content";

export default function Home() {
  return (
    <LanguageProvider>
      <a className="skip-link" href="#conteudo"><Text value={copy.skip} /></a>
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <ConceptSection />
        <SpaceGallery />
        <MenuShowcase />
        <ReviewsSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
