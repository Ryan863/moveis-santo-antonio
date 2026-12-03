"use client";

import { PROCESS_STEPS } from "@/data/business";

export function ProcessSection() {
  return (
    <section className="bg-[#1E2821] text-[#F8F6F1] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="section-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C69A72] font-semibold">
              03 / COMO COMPRAR
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal">
              Atendimento presencial ou 100% pelo WhatsApp,{" "}
              <em className="italic text-[#C69A72] font-normal">
                em quatro etapas claras
              </em>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#C7C0B6] max-w-md leading-relaxed">
            Do primeiro contato até a montagem final em Itapema, Porto Belo e região
            litorânea, você conta com acompanhamento direto da nossa equipe.
          </p>
        </div>

        <div className="stagger-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-white/15">
          {PROCESS_STEPS.map((step) => (
            <div key={step.index} className="stagger-item space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl text-[#C69A72] tabular-nums">
                  {step.index}
                </span>
                <span className="h-px flex-1 ml-4 bg-white/15" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl text-[#F8F6F1] leading-snug">
                {step.title}
              </h3>
              <p className="text-sm text-[#C7C0B6] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
