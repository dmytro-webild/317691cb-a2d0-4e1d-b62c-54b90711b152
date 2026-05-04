"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactForm from '@/components/form/ContactForm';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterCard from '@/components/sections/footer/FooterCard';
import { User, Truck } from "lucide-react";

export default function CheckoutPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "Início", id: "/" },
              { name: "Produtos", id: "/products" },
              { name: "Checkout", id: "/checkout" }
            ]}
            brandName="SHARK"
          />
        </div>

        <div className="py-24 px-6 flex justify-center">
          <div className="max-w-2xl w-full">
            <ContactForm 
              title="Identificação do Cliente"
              description="Preencha seus dados para finalizarmos o seu pedido com segurança."
              tag="Dados de Entrega"
              tagIcon={User}
              inputPlaceholder="Seu nome completo"
              buttonText="Continuar para Pagamento"
              className="mb-12"
              useInvertedBackground={false}
            />

            <ContactForm 
              title="Método de Entrega"
              description="Escolha a melhor forma de receber seus suplementos."
              tag="Envio"
              tagIcon={Truck}
              inputPlaceholder="Selecione: Padrão, Expresso ou Retirada"
              buttonText="Confirmar Entrega"
              useInvertedBackground={false}
            />
          </div>
        </div>

        <div id="footer" data-section="footer">
            <FooterCard
            logoText="SHARK"
            copyrightText="© 2025 Shark Suplementos. Performance inegociável."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}