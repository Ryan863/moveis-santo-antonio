"use client";

import Image from "next/image";
import { MessageCircle, ArrowRight } from "lucide-react";
import { DNA_PILLARS } from "@/data/business";

interface DnaSectionProps {
  onOpenWhatsAppModal: () => void;
}

export function DnaSection({ onOpenWhatsAppModal }: DnaSectionProps) {
  return (
    <section
      id="planejados"
      className="scroll-mt-24 bg-[#EFECE4] text-[#191614] py-16 sm:py-24 border-b border-[#191614]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 section-reveal space-y-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#191614]/15 bg-[#F8F6F1]">
              <Image
                src="/images/dna-showroom.jpg"
                alt="Detalhes de acabamento em MDF amadeirado, linho e mobiliário de alto padrão da Móveis Santo Antônio"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#191614]/92 text-[#F8F6F1] p-5 rounded-sm border border-white/10">
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C69A72] font-semibold">
                  ATENDIMENTO 100% ONLINE PELO WHATSAPP
                </p>
                <p className="font-display text-xl sm:text-2xl mt-1 leading-snug">
                  Fotos reais, medidas e fechamento sem sair de casa
                </p>
                <p className="text-xs text-[#C7C0B6] mt-2 leading-relaxed">
                  Nossa equipe envia fotos, dimensões e detalhes do acabamento para você
                  escolher com segurança e agilidade.
                </p>
              </div>
            </div>

            <div className="px-4 py-3 border border-[#191614]/12 bg-[#F8F6F1] rounded-sm flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#5C554E]">
              <span>EMPRESA FAMILIAR &bull; LIDERADA POR MULHERES</span>
              <span className="text-[#9E6B43] font-semibold">ITAPEMA - SC</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="section-reveal space-y-3">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#9E6B43] font-semibold">
                02 / O DNA SANTO ANTÔNIO
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal text-[#191614]">
                Sob medida, pronta entrega e ponta de estoque{" "}
                <em className="italic text-[#9E6B43] font-normal">
                  com equipe própria em cada etapa
                </em>
              </h2>
            </div>

            <div className="stagger-group divide-y divide-[#191614]/12 border-t border-b border-[#191614]/12">
              {DNA_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="stagger-item py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-display text-3xl text-[#9E6B43] tabular-nums">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-display text-2xl text-[#191614] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#5C554E] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="section-reveal flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onOpenWhatsAppModal}
                className="inline-flex items-center justify-center gap-2.5 bg-[#191614] hover:bg-[#9E6B43] text-[#F8F6F1] px-6 py-3.5 min-h-[48px] rounded-sm text-xs tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Solicitar Atendimento Online</span>
              </button>
              <a
                href="#unidades"
                className="inline-flex items-center justify-center gap-2 text-xs tracking-[0.18em] uppercase font-medium text-[#191614] hover:text-[#9E6B43] py-3 px-2 transition-colors"
              >
                <span>Conhecer as 3 unidades físicas</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
