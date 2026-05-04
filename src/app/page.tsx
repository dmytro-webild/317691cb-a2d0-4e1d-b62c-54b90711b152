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
import { CheckCircle, Clock, Shield, TrendingUp, Truck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        { name: "Início", id: "hero" },
        { name: "Produtos", id: "products" },
        { name: "Resultados", id: "metrics" },
        { name: "Depoimentos", id: "testimonials" },
      ]}
      brandName="SHARK"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{ variant: "sparkles-gradient" }}
      title="Performance, força e resultado real"
      description="Suplementos selecionados para quem não aceita ficar na média. Mais de 10000 clientes já evoluíram com a gente."
      buttons={[{ text: "QUERO RESULTADO", href: "#products" }]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-drinking-juice-food-complements_23-2149103205.jpg", imageAlt: "Athlete performance" },
        { imageSrc: "http://img.b2bpic.net/free-photo/determined-woman-with-elastic-rope_23-2147752864.jpg", imageAlt: "Intense training" },
        { imageSrc: "http://img.b2bpic.net/free-photo/combination-makeup-textures_23-2150039245.jpg", imageAlt: "Premium Whey" },
        { imageSrc: "http://img.b2bpic.net/free-photo/orange-carrot-falling-water-splash-against-black-background_23-2147867026.jpg", imageAlt: "Drink preparation" },
        { imageSrc: "http://img.b2bpic.net/free-photo/plastic-jar_187299-46118.jpg", imageAlt: "Creatine jar" },
        { imageSrc: "http://img.b2bpic.net/free-photo/bodybuilder-training-with-heavy-dumbbell_1098-743.jpg", imageAlt: "Muscle definition" },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        { id: "p1", name: "Shark Whey Protein", price: "R$ 159,90", imageSrc: "http://img.b2bpic.net/free-photo/plastic-jar_187299-45986.jpg", priceButtonProps: { children: "COMPRAR AGORA" } },
        { id: "p2", name: "Shark Creatina Pro", price: "R$ 99,90", imageSrc: "http://img.b2bpic.net/free-photo/bald-muscular-man-holding-chain_23-2147687680.jpg", priceButtonProps: { children: "GARANTIR O MEU" } },
        { id: "p3", name: "Shark Pre-Workout X", price: "R$ 129,90", imageSrc: "http://img.b2bpic.net/free-photo/protein-powder_187299-45979.jpg", priceButtonProps: { children: "QUERO RESULTADO" } },
        { id: "p4", name: "BCAA Complex", price: "R$ 89,90", imageSrc: "http://img.b2bpic.net/free-photo/futuristic-representation-water-bottle_23-2151048099.jpg", priceButtonProps: { children: "COMPRAR AGORA" } },
        { id: "p5", name: "Glutamina Max", price: "R$ 119,90", imageSrc: "http://img.b2bpic.net/free-photo/man-with-medical-mask-using-hand-sanitizer-gym_23-2148766043.jpg", priceButtonProps: { children: "GARANTIR O MEU" } },
        { id: "p6", name: "Shark Multivitamin", price: "R$ 79,90", imageSrc: "http://img.b2bpic.net/free-photo/preparing-healthy-oatmeal-porridge-eating-jar-natural-yoghurt-wholenut-ripe-blueberry-strawberry-oat-mix-together-fresh-organic-snack-health-diet-concept-idea-breakfast_273609-38200.jpg", priceButtonProps: { children: "QUERO RESULTADO" } },
      ]}
      title="Catálogo de Alta Performance"
      description="Nossos suplementos são desenhados para quebrar platôs. Escolha a sua arma e conquiste a evolução máxima hoje mesmo."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Pureza Absoluta", description: "Cada dose contém exatamente o que promete, sem enchimentos. Sua performance não admite falhas.", media: { imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-break-gym_23-2148024284.jpg" },
          items: [
            { icon: Shield, text: "Qualidade certificada e garantida" },
            { icon: CheckCircle, text: "Zero subprodutos desnecessários" },
          ],
          reverse: false
        },
        {
          title: "Potência Explosiva", description: "Desenvolvido com tecnologia de absorção ultra rápida para ganhos reais de força e volume muscular.", media: { imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-holding-water-bottle_23-2149734741.jpg" },
          items: [
            { icon: Zap, text: "Energia que dura até o fim do treino" },
            { icon: TrendingUp, text: "Recuperação acelerada e eficiente" },
          ],
          reverse: true
        },
        {
          title: "Logística de Elite", description: "Enviamos em até 24h para que seu cronograma de treino nunca sofra pausas por falta de suplemento.", media: { imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-sand-bowls-spoon_23-2148724083.jpg" },
          items: [
            { icon: Truck, text: "Rastreio completo em tempo real" },
            { icon: Clock, text: "Compromisso inegociável com prazos" },
          ],
          reverse: false
        },
      ]}
      title="Por que somos a escolha dos que vencem"
      description="Se o seu objetivo é superar seus próprios limites, você precisa de suplementos que não brincam de ser eficazes."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        { id: "m1", value: "10.000+", title: "Atletas Transformados", items: ["Resultados provados"] },
        { id: "m2", value: "98%", title: "Padrão de Pureza", items: ["Elite em matérias-primas"] },
        { id: "m3", value: "24h", title: "Agilidade no Envio", items: ["Suplemento na mão"] },
      ]}
      title="Resultados que falam por nós"
      description="Números reais que confirmam nosso comprometimento com a sua evolução diária."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        { id: "t1", name: "Lucas S.", imageSrc: "http://img.b2bpic.net/free-photo/sexy-slim-blonde-girl-sportswear-posing-studio-isolated-dark-background_613910-18418.jpg" },
        { id: "t2", name: "Mariana R.", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-fit-man-gym_23-2149445953.jpg" },
        { id: "t3", name: "Pedro F.", imageSrc: "http://img.b2bpic.net/free-photo/black-man-standing-lifting-barbell-gym_1262-16023.jpg" },
        { id: "t4", name: "Ana C.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-muscular-bearded-tattoed-male-with-stylish-haircut-wearing-black-sportswear-isolated-dark-background_613910-21126.jpg" },
        { id: "t5", name: "João L.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-blogger-smiling_23-2148538932.jpg" },
        { id: "t6", name: "Carlos B.", imageSrc: "http://img.b2bpic.net/free-photo/handsome-shirtless-muscular-man-with-tattooes-his-body-holding-his-head-isolated-grey-background_613910-2659.jpg" },
      ]}
      cardTitle="Quem alcançou o topo com a gente"
      cardTag="Comunidade Shark"
      cardAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={false}
      names={[
        "Academia X", "Strong Gym", "CrossFit Pro", "Elite Bodybuilding", "Supps Retail", "Team Shark", "Muscle Central"]
      }
      title="Marcas aliadas na sua performance"
      description="Parceiros estratégicos unidos pelo mesmo propósito: excelência."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        { id: "f1", title: "Onde vejo meu rastreio?", content: "Assim que seu pedido sair, enviamos as informações pelo seu e-mail e WhatsApp oficial." },
        { id: "f2", title: "Em quanto tempo recebo?", content: "Nosso compromisso é o envio rápido (até 24h), garantindo que sua suplementação não pare." },
        { id: "f3", title: "É tudo original?", content: "Selo Shark é garantia de procedência. Trabalhamos apenas com o que existe de melhor." },
        { id: "f4", title: "Qual produto devo escolher?", content: "Fale com nosso time via chat agora. Estamos prontos para montar seu combo de resultados." },
      ]}
      title="Dúvidas de quem vence"
      description="Respostas diretas para quem não quer perder tempo."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{ variant: "gradient-bars" }}
      text="Parar agora ou evoluir sempre?"
      buttons={[{ text: "GARANTIR O MEU", href: "#" }]}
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