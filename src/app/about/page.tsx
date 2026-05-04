"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Info } from "lucide-react";

export default function AboutPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "Início", id: "/" },
              { name: "Sobre", id: "about" },
              { name: "Contato", id: "contact" },
            ]}
            brandName="SHARK"
          />
        </div>
        <div id="about" data-section="about">
          <TestimonialCardFifteen 
            testimonial="Shark Suplementos: Performance Inegociável. Nascemos para atender atletas que exigem qualidade máxima. Nossos suplementos são desenvolvidos com tecnologia de ponta para garantir resultados reais."
            rating={5}
            author="Shark Suplementos Team"
            avatars={[{ src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5f5?q=80&w=200&h=200&auto=format&fit=crop", alt: "Shark Team" }]}
            ratingAnimation="slide-up"
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterCard
            logoText="SHARK"
            copyrightText="© 2025 Shark Suplementos. Performance inegociável."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}