"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function LojaPage() {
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
                    { name: "Loja", id: "/loja" },
                    { name: "Carrinho", id: "/carrinho" },
                ]}
                brandName="SHARK"
            />
        </div>
        <div id="products" data-section="products" className="pt-32 pb-20">
            <ProductCardThree 
                title="Nossa Loja"
                description="Explore nossa linha premium de suplementos."
                gridVariant="uniform-all-items-equal"
                animationType="slide-up"
                textboxLayout="default"
                useInvertedBackground={false}
                products={[
                    { id: "item1", name: "Shark Whey", price: "R$ 150,00", imageSrc: "http://img.b2bpic.net/free-photo/plastic-jar_187299-45986.jpg" },
                    { id: "item2", name: "Creatina", price: "R$ 90,00", imageSrc: "http://img.b2bpic.net/free-photo/plastic-jar_187299-45986.jpg" },
                    { id: "item3", name: "BCAA", price: "R$ 70,00", imageSrc: "http://img.b2bpic.net/free-photo/plastic-jar_187299-45986.jpg" }
                ]}
            />
        </div>
        <div id="footer" data-section="footer">
            <FooterCard logoText="SHARK" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}