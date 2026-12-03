"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle, Star } from "lucide-react";

interface HeroSectionProps {
  onOpenWhatsAppModal: () => void;
}

export function HeroSection({ onOpenWhatsAppModal }: HeroSectionProps) {
  return (
    <section
      id="topo"
      className="relative bg-[#F8F6F1] text-[#191614] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#191614]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="hero-reveal text-[11px] tracking-[0.24em] uppercase text-[#9E6B43] font-semibold">
              TRADIÇÃO E CONFIANÇA EM ITAPEMA &bull; DESDE 2000
            </p>

            <h1 className="hero-reveal font-display text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-[-0.015em] font-normal text-[#191614]">
              Há mais de 22 anos{" "}
              <em className="italic text-[#9E6B43] font-normal">
                transformando o seu lar
              </em>{" "}
              com móveis sob medida e pronta entrega
            </h1>

            <p className="hero-reveal text-base sm:text-lg text-[#5C554E] leading-relaxed max-w-xl">
              Projetos personalizados em MDF, modulados de entrega ágil, estofados,
              salas de jantar e Ponta de Estoque com entrega e montagem próprias em
              Itapema, Porto Belo e região litorânea de SC.
            </p>

            <div className="hero-reveal flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenWhatsAppModal}
                className="inline-flex items-center justify-center gap-2.5 bg-[#191614] hover:bg-[#9E6B43] text-[#F8F6F1] px-6 py-3.5 min-h-[48px] rounded-sm text-xs tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </button>

              <a
                href="#ambientes"
                className="inline-flex items-center justify-center gap-2 border border-[#191614]/30 hover:border-[#9E6B43] hover:text-[#9E6B43] text-[#191614] px-6 py-3.5 min-h-[48px] rounded-sm text-xs tracking-[0.18em] uppercase font-medium transition-colors"
              >
                <span>Explorar Ambientes</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </a>
            </div>

            <div className="hero-reveal flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs text-[#5C554E]">
              <span>Loja familiar liderada por mulheres</span>
              <span aria-hidden="true" className="text-[#9E6B43]">
                &bull;
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#191614] tabular-nums">
                <Star
                  className="w-3.5 h-3.5 fill-[#9E6B43] text-[#9E6B43]"
                  aria-hidden="true"
                />
                <span>4,6 a 5,0 estrelas no Google</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 hero-reveal">
            <div className="relative overflow-hidden rounded-sm border border-[#191614]/15 bg-[#EFECE4]">
              <div className="relative aspect-[3/4] md:aspect-[16/11] w-full">
                <Image
                  src="/images/hero-desktop.jpg"
                  alt="Sala de estar contemporânea com estofado em linho, mesa de centro em nogueira e painel ripado da Móveis Santo Antônio em Itapema"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="hidden md:block object-cover"
                />
                <Image
                  src="/images/hero-mobile.jpg"
                  alt="Ambiente de sala de estar acolhedor da Móveis Santo Antônio em Itapema"
                  fill
                  priority
                  sizes="100vw"
                  className="block md:hidden object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3 bg-[#F8F6F1] border-t border-[#191614]/10 text-[10px] tracking-[0.2em] uppercase text-[#5C554E]">
                <span>SHOWROOM ITAPEMA &bull; SOB MEDIDA &amp; PRONTA ENTREGA</span>
                <span className="text-[#9E6B43] font-semibold">REG. 1987</span>
              </div>
            </div>
          </div>
        </div>

        <div className="stagger-group mt-12 sm:mt-16 pt-8 border-t border-[#191614]/12 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-10">
          <div className="stagger-item flex items-baseline gap-4">
            <span className="font-display text-3xl sm:text-4xl text-[#9E6B43] tabular-nums">
              +22 Anos
            </span>
            <div>
              <p className="text-xs tracking-[0.16em] uppercase font-semibold text-[#191614]">
                Tradição Familiar
              </p>
              <p className="text-sm text-[#5C554E] mt-0.5">
                Atuando desde os anos 2000 em Itapema e região.
              </p>
            </div>
          </div>

          <div className="stagger-item flex items-baseline gap-4">
            <span className="font-display text-3xl sm:text-4xl text-[#9E6B43] tabular-nums">
              3 Lojas
            </span>
            <div>
              <p className="text-xs tracking-[0.16em] uppercase font-semibold text-[#191614]">
                Morretes &amp; Meia Praia
              </p>
              <p className="text-sm text-[#5C554E] mt-0.5">
                Matriz, Filial e Unidade Ponta de Estoque &amp; Troca.
              </p>
            </div>
          </div>

          <div className="stagger-item flex items-baseline gap-4">
            <span className="font-display text-3xl sm:text-4xl text-[#9E6B43]">
              100%
            </span>
            <div>
              <p className="text-xs tracking-[0.16em] uppercase font-semibold text-[#191614]">
                Entrega &amp; Montagem Próprias
              </p>
              <p className="text-sm text-[#5C554E] mt-0.5">
                Logística ágil e atendimento online pelo WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
