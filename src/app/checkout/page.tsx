"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactForm from "@/components/form/ContactForm";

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
              { name: "Checkout", id: "/checkout" },
            ]}
            brandName="SHARK"
          />
        </div>

        <div id="checkout-form" className="py-24 px-6 flex flex-col items-center">
          <ContactForm 
            title="Finalizar Pedido"
            description="Preencha seus dados para concluir a compra de forma segura."
            tag="Checkout"
            useInvertedBackground={false}
            inputPlaceholder="Seu melhor e-mail"
            buttonText="Confirmar Pagamento"
            onSubmit={(email) => console.log("Checkout: ", email)}
          />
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