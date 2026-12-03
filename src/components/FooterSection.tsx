"use client";

import Image from "next/image";
import { MessageCircle, ArrowUpRight, Camera, Globe, Link2 } from "lucide-react";
import { COMPANY, SOCIAL_LINKS } from "@/data/business";

interface FooterSectionProps {
  onOpenWhatsAppModal: () => void;
}

export function FooterSection({ onOpenWhatsAppModal }: FooterSectionProps) {
  return (
    <footer className="bg-[#191614] text-[#F8F6F1]">
      <div className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src="/images/footer-ambient.jpg"
            alt="Sala de estar e jantar com iluminação arquitetônica quente à noite"
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#191614] via-[#191614]/80 to-[#191614]/70" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 py-20 sm:py-28 text-center space-y-6 section-reveal">
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#C69A72] font-semibold">
            MÓVEIS SANTO ANTÔNIO &bull; A LOJA DO SEU LAR
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-normal text-[#F8F6F1]">
            Pronto para mobiliar ou renovar{" "}
            <em className="italic text-[#C69A72] font-normal">
              cada ambiente do seu lar?
            </em>
          </h2>
          <p className="text-sm sm:text-base text-[#C7C0B6] max-w-2xl mx-auto leading-relaxed">
            Fale agora com a unidade mais próxima pelo WhatsApp, receba fotos e
            medidas sem compromisso ou visite nossos showrooms em Morretes e Meia
            Praia, Itapema – SC.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenWhatsAppModal}
              className="inline-flex items-center justify-center gap-2.5 bg-[#9E6B43] hover:bg-[#835634] text-[#F8F6F1] px-7 py-4 min-h-[48px] rounded-sm text-xs tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Escolher Unidade no WhatsApp</span>
            </button>

            <a
              href={SOCIAL_LINKS.linktree.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#C69A72] text-[#F8F6F1] px-6 py-4 min-h-[48px] rounded-sm text-xs tracking-[0.18em] uppercase font-medium transition-colors"
            >
              <span>Acessar Linktree Oficial</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-2xl tracking-[0.1em] uppercase text-[#F8F6F1]">
              {COMPANY.name}
            </p>
            <p className="text-sm text-[#C69A72] italic font-display text-lg">
              &ldquo;{COMPANY.slogans[0]}&rdquo;
            </p>
            <div className="text-xs text-[#C7C0B6] space-y-1 pt-2 leading-relaxed">
              <p>Razão Social: {COMPANY.legalName}</p>
              <p className="tabular-nums">CNPJ: {COMPANY.cnpj}</p>
              <p>Atuação: {COMPANY.region}</p>
              <p>{COMPANY.profile}</p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C69A72] font-semibold">
              Navegação
            </p>
            <ul className="space-y-2 text-sm text-[#C7C0B6]">
              <li>
                <a href="#ambientes" className="hover:text-[#F8F6F1] transition-colors">
                  Ambientes &amp; Soluções
                </a>
              </li>
              <li>
                <a href="#planejados" className="hover:text-[#F8F6F1] transition-colors">
                  Planejados &amp; Diferenciais
                </a>
              </li>
              <li>
                <a
                  href="#ponta-de-estoque"
                  className="hover:text-[#F8F6F1] transition-colors"
                >
                  Ponta de Estoque &amp; Troca
                </a>
              </li>
              <li>
                <a href="#avaliacoes" className="hover:text-[#F8F6F1] transition-colors">
                  Avaliações no Google
                </a>
              </li>
              <li>
                <a href="#unidades" className="hover:text-[#F8F6F1] transition-colors">
                  Unidades &amp; Horários
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C69A72] font-semibold">
              Canais Digitais Oficiais
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={SOCIAL_LINKS.instagramMain.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 border-b border-white/10 text-[#C7C0B6] hover:text-[#F8F6F1] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Camera className="w-4 h-4 text-[#C69A72]" aria-hidden="true" />
                  <span>Instagram: {SOCIAL_LINKS.instagramMain.handle}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={SOCIAL_LINKS.instagramOutlet.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 border-b border-white/10 text-[#C7C0B6] hover:text-[#F8F6F1] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Camera className="w-4 h-4 text-[#C69A72]" aria-hidden="true" />
                  <span>Ponta de Estoque: {SOCIAL_LINKS.instagramOutlet.handle}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={SOCIAL_LINKS.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 border-b border-white/10 text-[#C7C0B6] hover:text-[#F8F6F1] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#C69A72]" aria-hidden="true" />
                  <span>Facebook (~9,1 mil seguidores)</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={SOCIAL_LINKS.linktree.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 text-[#C7C0B6] hover:text-[#F8F6F1] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Link2 className="w-4 h-4 text-[#C69A72]" aria-hidden="true" />
                  <span>{SOCIAL_LINKS.linktree.label}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C7C0B6]/80">
          <p>
            &copy; 2026 {COMPANY.legalName}. Todos os direitos
            reservados.
          </p>
          <p>Itapema &bull; Santa Catarina &bull; Brasil</p>
        </div>
      </div>
    </footer>
  );
}
