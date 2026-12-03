"use client";

import { useState, useEffect } from "react";
import { Menu, X, MessageCircle, ArrowUpRight, MapPin } from "lucide-react";
import { UNITS } from "@/data/business";

interface NavbarProps {
  onOpenWhatsAppModal: () => void;
}

const NAV_ITEMS = [
  { label: "AMBIENTES", href: "#ambientes" },
  { label: "PLANEJADOS", href: "#planejados" },
  { label: "PONTA DE ESTOQUE", href: "#ponta-de-estoque" },
  { label: "AVALIAÇÕES", href: "#avaliacoes" },
  { label: "UNIDADES", href: "#unidades" },
];

export function Navbar({ onOpenWhatsAppModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="bg-[#191614] text-[#C7C0B6] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.12em]">
          <p className="truncate">
            Há mais de 22 anos transformando seu lar &bull; 3 Lojas em Itapema - SC (Morretes &amp; Meia Praia)
          </p>
          <a
            href="#unidades"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#C69A72] hover:text-[#F8F6F1] transition-colors uppercase tracking-[0.16em]"
          >
            <MapPin className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            <span>Ver endereços e horários</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-30 bg-[#F8F6F1]/92 backdrop-blur-md border-b border-[#191614]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
          <a
            href="#topo"
            className="flex flex-col leading-none group min-h-[44px] justify-center"
            aria-label="Móveis Santo Antônio - Voltar ao início"
          >
            <span className="font-display text-lg sm:text-xl tracking-[0.12em] font-semibold uppercase text-[#191614] group-hover:text-[#9E6B43] transition-colors">
              MÓVEIS SANTO ANTÔNIO
            </span>
            <span className="text-[10px] tracking-[0.26em] uppercase text-[#5C554E] mt-1">
              ITAPEMA &middot; SC &bull; DESDE 2000
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] tracking-[0.2em] uppercase text-[#191614]/80 hover:text-[#9E6B43] transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenWhatsAppModal}
              className="hidden sm:inline-flex items-center gap-2 bg-[#191614] hover:bg-[#9E6B43] text-[#F8F6F1] px-5 py-3 min-h-[44px] rounded-sm text-[11px] tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#191614]/20 text-[#191614] hover:bg-[#191614]/5 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
          className="fixed inset-0 z-50 bg-[#191614] text-[#F8F6F1] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex flex-col">
                <span className="font-display text-lg tracking-[0.12em] uppercase font-semibold">
                  MÓVEIS SANTO ANTÔNIO
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#C7C0B6] mt-0.5">
                  Itapema &bull; Porto Belo &bull; SC
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fechar menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-white/20 text-[#F8F6F1] cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Links do menu mobile" className="mt-8 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-3.5 border-b border-white/10 font-display text-2xl text-[#F8F6F1] hover:text-[#C69A72] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans tracking-[0.2em] text-[#C69A72] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C69A72]">
              WhatsApp Direto por Unidade
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {UNITS.map((unit) => (
                <a
                  key={unit.id}
                  href={unit.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-4 py-3 min-h-[44px] rounded-sm bg-white/5 border border-white/15 hover:border-[#C69A72] transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F8F6F1]">{unit.shortName}</p>
                    <p className="text-xs text-[#C7C0B6] tabular-nums">{unit.phoneDisplay}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#C69A72]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
