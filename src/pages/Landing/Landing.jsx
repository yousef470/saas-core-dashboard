import Hero from "../../components/landing/sections/Hero";
import Stats from "../../components/landing/Stats";
import Features from "../../components/landing/sections/Features";
import Integrations from "../../components/landing/Integrations";
import Testimonials from "../../components/landing/sections/Testimonials";
import Pricing from "../../components/landing/sections/Pricing";
import FAQ from "../../components/landing/sections/FAQ";
import CTA from "../../components/landing/sections/CTA";
import Footer from "../../components/landing/layout/Footer";
import Navbar from "../../components/landing/layout/Navbar";
import Showcase from "../../components/landing/showcase/Showcase";
import FadeInSection from "../../components/landing/ui/FadeInSection";
import LandingChat from "../../components/landing/chat/LandingChat";

import useLandingSections from "../../hooks/useLandingSections";

export default function Landing() {
  const { sections } = useLandingSections();

  return (
    <>
      {sections.navbar && <Navbar />}

      <main>
        {sections.hero && (
          <FadeInSection>
            <Hero />
          </FadeInSection>
        )}

        {sections.stats && (
          <FadeInSection>
            <Stats />
          </FadeInSection>
        )}

        {sections.features && (
          <FadeInSection>
            <Features />
          </FadeInSection>
        )}

        {sections.showcase && (
          <FadeInSection>
            <Showcase />
          </FadeInSection>
        )}

        {sections.pricing && (
          <FadeInSection>
            <Pricing />
          </FadeInSection>
        )}

        {sections.testimonials && (
          <FadeInSection>
            <Testimonials />
          </FadeInSection>
        )}

        {sections.faq && (
          <FadeInSection>
            <FAQ />
          </FadeInSection>
        )}

        {sections.integrations && (
          <Integrations />
        )}

        {sections.cta && (
          <CTA />
        )}
      </main>
    <LandingChat />
      {sections.footer && <Footer />}
    </>
  );
}