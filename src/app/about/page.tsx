"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Info, Target } from "lucide-react";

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
          <TestimonialAboutCard 
            tag="Sobre Nós"
            tagIcon={Info}
            title="Shark Suplementos: Performance Inegociável"
            description="Nascemos para atender atletas que exigem qualidade máxima. Nossos suplementos são desenvolvidos com tecnologia de ponta para garantir resultados reais."
            subdescription="Estamos no mercado há mais de 10 anos transformando corpos e vidas através da nutrição de elite."
            icon={Target}
            videoSrc="https://player.vimeo.com/video/123456789"
            videoAriaLabel="Vídeo sobre a Shark Suplementos"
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