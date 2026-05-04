"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function CarrinhoPage() {
  return (
    <ThemeProvider>
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
            navItems={[
                { name: "Início", id: "/" },
                { name: "Loja", id: "/loja" },
                { name: "Carrinho", id: "/carrinho" },
            ]}
            brandName="SHARK"
        />
        <div className="min-h-screen pt-32 px-6 flex flex-col items-center">
            <h1 className="text-4xl font-bold mb-8">Seu Carrinho</h1>
            <div className="w-full max-w-4xl p-8 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
                <p>Nenhum item adicionado ainda.</p>
            </div>
        </div>
        <FooterCard logoText="SHARK" />
      </ReactLenis>
    </ThemeProvider>
  );
}