"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import LegalSection from '@/components/legal/LegalSection';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function ShippingPage() {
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
            title="Política de Envio e Devolução"
            sections={[
                { heading: "Envios", content: { type: 'paragraph', text: "Enviamos para todo o Brasil em até 24h úteis." } },
                { heading: "Devoluções", content: { type: 'paragraph', text: "Você pode solicitar devolução em até 7 dias após o recebimento." } }
            ]}
        />
        <FooterCard logoText="SHARK" />
      </ReactLenis>
    </ThemeProvider>
  );
}