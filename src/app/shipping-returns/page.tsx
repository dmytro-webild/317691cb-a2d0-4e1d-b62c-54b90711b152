"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import LegalSection from '@/components/legal/LegalSection';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function ShippingPage() {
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
              title="Política de Envio e Devolução"
              sections={[
                  { heading: "Envios", content: { type: 'paragraph', text: "Enviamos para todo o Brasil em até 24h úteis." } },
                  { heading: "Devoluções", content: { type: 'paragraph', text: "Você pode solicitar devolução em até 7 dias após o recebimento." } }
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