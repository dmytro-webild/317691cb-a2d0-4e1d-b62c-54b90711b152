"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function LojaPage() {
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
        <div className="pt-32 pb-20">
            <ProductCardThree 
                title="Nossa Loja"
                description="Explore nossa linha premium de suplementos."
                gridVariant="uniform-all-items-equal"
                animationType="slide-up"
                textboxLayout="default"
                products={[
                    { id: "item1", name: "Shark Whey", price: "R$ 150,00", imageSrc: "http://img.b2bpic.net/free-photo/plastic-jar_187299-45986.jpg" }
                ]}
            />
        </div>
        <FooterCard logoText="SHARK" />
      </ReactLenis>
    </ThemeProvider>
  );
}