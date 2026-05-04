"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function ContactPage() {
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
        <div id="contact-section" data-section="contact-section">
          <ContactCenter 
              tag="Contato"
              title="Entre em Contato"
              description="Estamos prontos para atender você."
              background={{ variant: "gradient-bars" }}
              useInvertedBackground={false}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterCard logoText="SHARK" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}