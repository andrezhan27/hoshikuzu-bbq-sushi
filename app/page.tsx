import { BookingSection } from "@/components/BookingSection";
import { ConceptSection } from "@/components/ConceptSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Text } from "@/components/LanguageProvider";
import { MenuShowcase } from "@/components/MenuShowcase";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SpaceGallery } from "@/components/SpaceGallery";
import { copy } from "@/lib/content";
import { getRestaurantLegalLinks } from "@/lib/restaurant-legal";

export default async function Home() {
  const legalLinks = await getRestaurantLegalLinks();

  return (
    <>
      <a className="skip-link" href="#conteudo"><Text value={copy.skip} /></a>
      <Navbar />
      <main className="home-main" id="conteudo" tabIndex={-1}>
        <Hero />
        <ConceptSection />
        <SpaceGallery />
        <MenuShowcase />
        <PricingSection />
        <ReviewsSection />
        <BookingSection />
        <ContactSection />
      </main>
      <Footer legalLinks={legalLinks} />
    </>
  );
}
