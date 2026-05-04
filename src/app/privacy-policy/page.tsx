"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import LegalSection from '@/components/legal/LegalSection';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function PrivacyPage() {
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
            title="Política de Privacidade"
            sections={[
                { heading: "Dados", content: { type: 'paragraph', text: "Respeitamos sua privacidade e protegemos seus dados pessoais." } }
            ]}
        />
        <FooterCard logoText="SHARK" />
      </ReactLenis>
    </ThemeProvider>
  );
}