"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function CartPage() {
  return (
    <ThemeProvider>
      <NavbarLayoutFloatingOverlay
        navItems={[
          { name: "Início", id: "/" },
          { name: "Carrinho", id: "/cart" }
        ]}
        brandName="SHARK"
      />
      <main className="container mx-auto px-4 py-20 min-h-[60vh]">
        <h1 className="text-4xl font-bold mb-8">Seu Carrinho</h1>
        <p>Itens selecionados aparecerão aqui.</p>
        <a href="/checkout" className="mt-8 inline-block px-6 py-3 bg-primary text-white rounded-full">
          Finalizar Compra
        </a>
      </main>
      <FooterCard logoText="SHARK" />
    </ThemeProvider>
  );
}