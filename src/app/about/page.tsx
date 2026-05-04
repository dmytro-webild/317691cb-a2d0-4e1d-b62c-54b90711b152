"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function AboutPage() {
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
        <InlineImageSplitTextAbout
            heading={[{ type: 'text', content: 'Sobre a SHARK Suplementos' }]}
        />
        <FooterCard logoText="SHARK" />
      </ReactLenis>
    </ThemeProvider>
  );
}