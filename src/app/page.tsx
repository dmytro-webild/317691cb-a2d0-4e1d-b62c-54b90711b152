"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { CheckCircle, Shield, Zap, MessageSquare, Package, Home, Check } from "lucide-react";

export default function LandingPage() {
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
        { name: "Início", id: "hero" },
        { name: "Produtos", id: "products" },
        { name: "Diferenciais", id: "features" },
        { name: "Resultados", id: "metrics" },
        { name: "Depoimentos", id: "testimonials" },
      ]}
      brandName="SHARK"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{ variant: "sparkles-gradient" }}
      title="Pedido Confirmado!"
      description="Obrigado por escolher a SHARK. Seu pedido #SK-88291 foi registrado com sucesso e está sendo preparado pela nossa equipe."
      tag="Sucesso no seu pedido!"
      tagIcon={Check}
      tagAnimation="blur-reveal"
      buttons={[
        { text: "CONFIRMAR NO WHATSAPP", href: "https://wa.me/5500000000000" },
        { text: "RASTREAR PEDIDO", href: "#tracking" }
      ]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-drinking-juice-food-complements_23-2149103205.jpg", imageAlt: "Confirmation success" }
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      cardClassName="border-2 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
      products={[
        { id: "p1", name: "Shark Whey Protein", price: "R$ 159,90", imageSrc: "http://img.b2bpic.net/free-photo/plastic-jar_187299-45986.jpg" },
        { id: "p2", name: "Shark Creatina Pro", price: "R$ 99,90", imageSrc: "http://img.b2bpic.net/free-photo/bald-muscular-man-holding-chain_23-2147687680.jpg" }
      ]}
      title="Resumo do seu pedido"
      description="Verifique os itens incluídos na sua compra atual."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      iconClassName="text-cyan-400"
      features={[
        { title: "Status: Em Separação", description: "Estamos conferindo cada item para garantir a qualidade total que você espera.", media: { imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-break-gym_23-2148024284.jpg" }, items: [{ icon: Package, text: "Embalagem premium" }], reverse: false },
        { title: "Rastreio Disponível", description: "O código de rastreamento será atualizado em até 24h úteis neste painel.", media: { imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-holding-water-bottle_23-2149734741.jpg" }, items: [{ icon: Zap, text: "Atualizações via WhatsApp" }], reverse: true },
      ]}
      title="Acompanhamento e suporte"
      description="Tudo o que você precisa saber sobre o status da sua entrega."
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