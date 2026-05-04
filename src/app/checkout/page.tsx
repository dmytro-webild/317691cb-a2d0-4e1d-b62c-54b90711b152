"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function CheckoutPage() {
  return (
    <ThemeProvider defaultButtonVariant="text-stagger" defaultTextAnimation="entrance-slide" borderRadius="rounded" contentWidth="medium" sizing="medium" background="circleGradient" cardStyle="glass-elevated" primaryButtonStyle="gradient" secondaryButtonStyle="glass" headingFontWeight="normal">
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Início", id: "/" },
            { name: "Carrinho", id: "/cart" },
            { name: "Sobre", id: "/about" },
            { name: "Contato", id: "/contact" }
          ]}
          brandName="SHARK"
        />
      </div>
      <main className="container mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Opções de Entrega</h2>
            <div className="space-y-4">
                <label className="flex items-center space-x-2"><input type="radio" name="delivery" /> <span>Entrega (Delivery)</span></label>
                <label className="flex items-center space-x-2"><input type="radio" name="delivery" /> <span>Retirada (Pickup)</span></label>
            </div>
            <h2 className="text-2xl font-semibold mt-8 mb-4">Endereço</h2>
            <input className="w-full p-3 border rounded" placeholder="Digite seu endereço" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-4">Resumo do Pedido</h2>
            <div className="bg-gray-100 p-6 rounded-xl">
              <p>Total: R$ 0,00</p>
              <h3 className="font-semibold mt-4">Forma de Pagamento</h3>
              <div className="space-y-2 mt-2">
                <label className="flex items-center space-x-2"><input type="radio" name="pay" /> <span>Pix</span></label>
                <label className="flex items-center space-x-2"><input type="radio" name="pay" /> <span>Cartão de Crédito</span></label>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div id="footer" data-section="footer">
        <FooterCard logoText="SHARK" />
      </div>
    </ThemeProvider>
  );
}