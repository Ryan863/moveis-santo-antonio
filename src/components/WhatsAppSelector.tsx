"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X, ArrowUpRight, Clock } from "lucide-react";
import { UNITS } from "@/data/business";

interface WhatsAppSelectorProps {
  modalOpen: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
}

export function WhatsAppSelector({
  modalOpen,
  onCloseModal,
  onOpenModal,
}: WhatsAppSelectorProps) {
  const [floatingMenuOpen, setFloatingMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseModal();
        setFloatingMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onCloseModal]);

  return (
    <>
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191614]/75 backdrop-blur-sm"
          onClick={onCloseModal}
        >
          <div
            className="w-full max-w-xl bg-[#F8F6F1] text-[#191614] border border-[#191614]/20 rounded-sm shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 bg-[#191614] text-[#F8F6F1]">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C69A72] font-semibold">
                  ATENDIMENTO 100% ONLINE PELO WHATSAPP
                </p>
                <h3 id="wa-modal-title" className="font-display text-2xl sm:text-3xl mt-1">
                  Escolha a unidade ideal para você
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Fechar seleção de unidades"
                className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-white/20 text-[#F8F6F1] hover:border-[#C69A72] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-3 max-h-[75vh] overflow-y-auto">
              {UNITS.map((unit) => (
                <a
                  key={unit.id}
                  href={unit.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onCloseModal}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-sm border border-[#191614]/15 bg-white hover:border-[#9E6B43] transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#9E6B43]">
                        {unit.badge}
                      </span>
                    </div>
                    <p className="font-display text-xl text-[#191614] group-hover:text-[#9E6B43] transition-colors">
                      {unit.name}
                    </p>
                    <p className="text-xs text-[#5C554E]">{unit.address}</p>
                    <p className="inline-flex items-center gap-1.5 text-[11px] text-[#5C554E] tabular-nums">
                      <Clock className="w-3 h-3 text-[#9E6B43]" aria-hidden="true" />
                      <span>
                        {unit.hoursWeek} &bull; {unit.hoursSat}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#191614]/10">
                    <span className="text-xs font-semibold text-[#191614] tabular-nums">
                      {unit.phoneDisplay}
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-[#191614] group-hover:bg-[#9E6B43] text-[#F8F6F1] transition-colors">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <aside
        aria-label="Atalho de atendimento WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2"
      >
        {floatingMenuOpen && (
          <div className="w-72 rounded-sm bg-[#191614] text-[#F8F6F1] border border-[#C69A72]/40 shadow-2xl p-3 space-y-2">
            <div className="flex items-center justify-between px-1 pb-1.5 border-b border-white/10">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#C69A72] font-semibold">
                Falar no WhatsApp
              </span>
              <button
                type="button"
                onClick={() => setFloatingMenuOpen(false)}
                aria-label="Fechar atalhos do WhatsApp"
                className="text-[#C7C0B6] hover:text-[#F8F6F1] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {UNITS.map((unit) => (
              <a
                key={unit.id}
                href={unit.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setFloatingMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-sm bg-white/5 hover:bg-[#9E6B43] transition-colors"
              >
                <div>
                  <p className="text-xs font-medium text-[#F8F6F1]">
                    {unit.shortName}
                    {unit.contactPerson ? ` (${unit.contactPerson})` : ""}
                  </p>
                  <p className="text-[11px] text-[#C7C0B6] tabular-nums">
                    {unit.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C69A72]" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            if (window.innerWidth < 640) {
              onOpenModal();
            } else {
              setFloatingMenuOpen((prev) => !prev);
            }
          }}
          aria-label="Abrir atendimento pelo WhatsApp"
          className="group relative inline-flex items-center justify-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#1E2821] hover:bg-[#9E6B43] text-[#F8F6F1] border border-[#C69A72]/50 shadow-lg transition-colors cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C69A72] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C69A72]" />
          </span>
          <MessageCircle className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
          <span className="text-[11px] tracking-[0.16em] uppercase font-medium">
            WhatsApp
          </span>
        </button>
      </aside>
    </>
  );
}
