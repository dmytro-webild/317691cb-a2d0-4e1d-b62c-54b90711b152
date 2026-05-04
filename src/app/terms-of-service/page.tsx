"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import LegalSection from '@/components/legal/LegalSection';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function TermsPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
              navItems={[
                  { name: "Início", id: "/" },
                  { name: "Sobre", id: "/about" },
                  { name: "Contato", id: "/contact" },
                  { name: "Termos", id: "/terms-of-service" },
                  { name: "Privacidade", id: "/privacy-policy" }
              ]}
              brandName="SHARK"
          />
        </div>
        <div id="legal-section" data-section="legal-section">
          <LegalSection 
              layout="page"
              title="Termos de Serviço"
              sections={[
                  { heading: "Uso do Site", content: { type: 'paragraph', text: "Ao utilizar este site, você concorda com nossos termos." } }
              ]}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterCard logoText="SHARK" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}