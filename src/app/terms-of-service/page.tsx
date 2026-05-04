"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import LegalSection from '@/components/legal/LegalSection';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function TermsPage() {
  return (
    <ThemeProvider>
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
            navItems={[
                { name: "Início", id: "/" },
                { name: "Produtos", id: "/" },
                { name: "Resultados", id: "/" },
                { name: "Depoimentos", id: "/" },
                { name: "Sobre", id: "/about" },
                { name: "Contato", id: "/contact" },
            ]}
            brandName="SHARK"
        />
        <LegalSection 
            layout="page"
            title="Termos de Serviço"
            sections={[
                { heading: "Uso do Site", content: { type: 'paragraph', text: "Ao utilizar este site, você concorda com nossos termos." } }
            ]}
        />
        <FooterCard logoText="SHARK" />
      </ReactLenis>
    </ThemeProvider>
  );
}