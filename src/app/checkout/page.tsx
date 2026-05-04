"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import { useState } from 'react';
import { ShieldCheck, Truck, CreditCard, User } from 'lucide-react';

export default function CheckoutPage() {
  const [step, setStep] = useState(1);

  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
            navItems={[{ name: "Voltar à Loja", id: "/" }]}
            brandName="SHARK"
        />
        
        <main className="pt-32 pb-20 px-4 min-h-screen">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-10 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
              Finalizar Pedido
            </h1>

            <div className="grid gap-8 bg-black/40 border border-cyan-900/30 p-8 rounded-3xl backdrop-blur-xl">
              <div className="flex justify-between items-center mb-8 border-b border-cyan-900/30 pb-6">
                {['Identificação', 'Entrega', 'Pagamento'].map((s, i) => (
                  <div key={s} className={`flex items-center gap-2 ${step >= i + 1 ? 'text-cyan-400' : 'text-slate-600'}`}>
                    <span className="w-8 h-8 rounded-full border border-current flex items-center justify-center font-bold">{i + 1}</span>
                    <span className="hidden md:inline">{s}</span>
                  </div>
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl text-white font-semibold flex items-center gap-2"><User className="text-cyan-400" /> Seus Dados</h2>
                  <input type="text" placeholder="Nome Completo" className="w-full bg-slate-900/50 p-4 rounded-xl border border-cyan-900" />
                  <input type="email" placeholder="E-mail" className="w-full bg-slate-900/50 p-4 rounded-xl border border-cyan-900" />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="tel" placeholder="Telefone" className="w-full bg-slate-900/50 p-4 rounded-xl border border-cyan-900" />
                    <input type="text" placeholder="CPF ou CNPJ" className="w-full bg-slate-900/50 p-4 rounded-xl border border-cyan-900" />
                  </div>
                  <button onClick={() => setStep(2)} className="w-full bg-cyan-600 py-4 rounded-full font-bold hover:bg-cyan-500 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                    Continuar para Entrega
                  </button>
                </div>
              )}

              <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs text-slate-400 border-t border-cyan-900/30 pt-6">
                <div className="flex flex-col items-center gap-2"><ShieldCheck className="w-6 h-6 text-emerald-500" /> Compra Segura</div>
                <div className="flex flex-col items-center gap-2"><Truck className="w-6 h-6 text-cyan-500" /> Envio Rápido</div>
                <div className="flex flex-col items-center gap-2"><CreditCard className="w-6 h-6 text-purple-500" /> Pagamento Protegido</div>
              </div>
            </div>
          </div>
        </main>
      </ReactLenis>
    </ThemeProvider>
  );
}