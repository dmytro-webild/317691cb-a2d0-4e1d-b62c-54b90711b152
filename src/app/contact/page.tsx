"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function ContactPage() {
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
        <ContactCenter 
            title="Entre em Contato"
            description="Estamos prontos para atender você."
            background={{ variant: "gradient-bars" }}
        />
        <FooterCard logoText="SHARK" />
      </ReactLenis>
    </ThemeProvider>
  );
}