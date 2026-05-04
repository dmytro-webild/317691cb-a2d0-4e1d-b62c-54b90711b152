"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactText from '@/components/sections/contact/ContactText';
import FooterCard from '@/components/sections/footer/FooterCard';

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
                    { name: "Status", id: "/features" },
                    { name: "Checkout", id: "/checkout" },
                ]}
                brandName="SHARK"
            />
        </div>
        <div id="checkout" data-section="checkout" className="pt-32 pb-20 min-h-screen flex items-center justify-center">
            <ContactText
                text="Finalize seu pedido com segurança usando nossa plataforma de pagamento otimizada."
                background={{ variant: "canvas-reveal" }}
                buttons={[{ text: "PAGAR AGORA", href: "#" }]}
                useInvertedBackground={false}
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