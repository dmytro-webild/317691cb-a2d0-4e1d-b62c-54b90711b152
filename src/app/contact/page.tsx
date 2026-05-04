"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Mail } from "lucide-react";

export default function ContactPage() {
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
        <div id="contact" data-section="contact">
          <ContactCTA 
            tag="Fale Conosco"
            tagIcon={Mail}
            title="Estamos prontos para atender você"
            description="Dúvidas, sugestões ou suporte? Nossa equipe de especialistas está a postos para ajudar você no seu objetivo."
            buttons={[{ text: "ENVIAR MENSAGEM", href: "mailto:contato@sharksuplementos.com" }]}
            background={{ variant: "sparkles-gradient" }}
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