"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import { Check, Package, MessageSquare } from "lucide-react";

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
        { name: "Status", id: "features" },
        { name: "Checkout", id: "/checkout" },
      ]}
      brandName="SHARK"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{ variant: "sparkles-gradient" }}
      title="Pedido Confirmado!"
      description="Parabéns! Seu pedido #SK-88291 foi confirmado com sucesso. Nossa equipe já está processando tudo e você receberá atualizações em tempo real pelo seu WhatsApp. A entrega estimada para sua região é de 3 a 5 dias úteis após o despacho."
      tag="Sucesso no seu pedido!"
      tagIcon={Check}
      tagAnimation="blur-reveal"
      buttons={[
        { text: "ACOMPANHAR NO WHATSAPP", href: "https://wa.me/5500000000000" },
        { text: "VOLTAR À LOJA", href: "/" }
      ]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-drinking-juice-food-complements_23-2149103205.jpg?_wi=1", imageAlt: "Confirmation success" }
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      cardClassName="border border-cyan-500/30 bg-background/50 backdrop-blur-sm"
      products={[
        { id: "p1", name: "Shark Whey Protein", price: "R$ 159,90", imageSrc: "http://img.b2bpic.net/free-photo/plastic-jar_187299-45986.jpg?_wi=1" },
        { id: "p2", name: "Shark Creatina Pro", price: "R$ 99,90", imageSrc: "http://img.b2bpic.net/free-photo/bald-muscular-man-holding-chain_23-2147687680.jpg?_wi=1" }
      ]}
      title="Itens do seu Pedido"
      description="Resumo rápido do que você comprou. Acompanhe a entrega destes itens no seu painel de cliente."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split-actions"
      useInvertedBackground={false}
      iconClassName="text-cyan-400"
      features={[
        { title: "Processamento Concluído", description: "Seu pedido foi aprovado e agora segue para a área de embalagem blindada.", media: { imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-break-gym_23-2148024284.jpg?_wi=1" }, items: [{ icon: Package, text: "Qualidade Premium" }], reverse: false },
        { title: "Suporte via WhatsApp", description: "Qualquer dúvida sobre a entrega, basta clicar no botão abaixo para falar com nosso time de especialistas. Garantimos atendimento em até 10 minutos para sua tranquilidade.", media: { imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-holding-water-bottle_23-2149734741.jpg?_wi=1" }, items: [{ icon: MessageSquare, text: "Atendimento humano" }], reverse: true },
      ]}
      title="O que acontece agora?"
      description="Acompanhe cada etapa até a entrega no seu endereço. Em caso de dúvidas sobre o status, rastreamento ou alterações no pedido, clique abaixo para abrir uma conversa direta no nosso WhatsApp e resolver tudo rapidamente com nossa equipe."
      buttons={[{ text: "FALAR COM UM ESPECIALISTA", href: "https://wa.me/5500000000000" }]}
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