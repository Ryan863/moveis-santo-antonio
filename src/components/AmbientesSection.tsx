"use client";

import Image from "next/image";
import { ArrowRight, Repeat } from "lucide-react";
import { CATEGORIES } from "@/data/business";

export function AmbientesSection() {
  const regularCategories = CATEGORIES.slice(0, 5);
  const outletCategory = CATEGORIES[5];

  const getColSpan = (index: number) => {
    if (index === 0) return "md:col-span-7";
    if (index === 1) return "md:col-span-5";
    return "md:col-span-4";
  };

  return (
    <section
      id="ambientes"
      className="scroll-mt-24 bg-[#191614] text-[#F8F6F1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="section-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14 border-b border-white/10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#C69A72] font-semibold">
              01 / AMBIENTES &amp; SOLUÇÕES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal">
              Do projeto sob medida em MDF{" "}
              <em className="italic text-[#C69A72] font-normal">
                à pronta entrega imediata
              </em>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#C7C0B6] max-w-md leading-relaxed">
            Selecione o ambiente ou solução ideal para o seu imóvel em Itapema,
            Porto Belo e região e receba fotos, medidas e orçamento direto pelo
            WhatsApp.
          </p>
        </div>

        <div className="stagger-group mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          {regularCategories.map((cat, idx) => (
            <article
              key={cat.id}
              className={`stagger-item ${getColSpan(
                idx
              )} group flex flex-col justify-between rounded-sm border border-white/10 bg-[#231F1C] overflow-hidden`}
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#191614]">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes={
                      idx === 0
                        ? "(max-width: 768px) 100vw, 58vw"
                        : "(max-width: 768px) 100vw, 40vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191614]/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-[#191614]/85 backdrop-blur-sm border border-white/15 text-[10px] tracking-[0.2em] uppercase text-[#C69A72]">
                      {cat.tag}
                    </span>
                    <span className="font-display text-xl text-[#F8F6F1]/90 tabular-nums">
                      {cat.index}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-3">
                  <h3 className="font-display text-2xl sm:text-[1.75rem] leading-tight text-[#F8F6F1]">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#C7C0B6] leading-relaxed">
                    {cat.description}
                  </p>
                  <ul className="pt-1 flex flex-wrap gap-2">
                    {cat.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-[11px] text-[#C7C0B6] px-2.5 py-1 border border-white/10 rounded-sm bg-white/[0.02]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-2">
                <a
                  href={cat.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-4 py-3 min-h-[44px] rounded-sm border border-white/20 hover:border-[#C69A72] hover:bg-[#9E6B43] text-[#F8F6F1] text-[11px] tracking-[0.18em] uppercase font-medium transition-colors"
                >
                  <span>{cat.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}

          <article
            id="ponta-de-estoque"
            className="stagger-item scroll-mt-28 md:col-span-12 rounded-sm border border-[#C69A72]/45 bg-[#231F1C] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#191614]">
              <Image
                src={outletCategory.image}
                alt={outletCategory.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-[#9E6B43] text-[#F8F6F1] text-[10px] tracking-[0.2em] uppercase font-semibold">
                <Repeat className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                <span>{outletCategory.tag}</span>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#C69A72] font-semibold">
                    OPORTUNIDADE &amp; ECONOMIA EM MORRETES
                  </span>
                  <span className="font-display text-2xl text-[#C69A72] tabular-nums">
                    {outletCategory.index}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl text-[#F8F6F1] leading-tight">
                  {outletCategory.title}
                </h3>

                <p className="text-sm sm:text-base text-[#C7C0B6] leading-relaxed">
                  {outletCategory.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {outletCategory.highlights.map((item) => (
                    <div
                      key={item}
                      className="p-3 rounded-sm border border-white/10 bg-white/[0.03] text-xs text-[#F8F6F1]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="text-xs text-[#C7C0B6]">
                  <p className="text-[#F8F6F1] font-medium">
                    Rua 424, nº 413 (em frente à Agromaf e ao Sicredi)
                  </p>
                  <p className="tabular-nums mt-0.5">
                    Seg–Sex 08h–18h | Sáb 08h–16h &bull; Nota 5,0 ★ no Google
                  </p>
                </div>

                <a
                  href={outletCategory.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#9E6B43] hover:bg-[#835634] text-[#F8F6F1] px-6 py-3.5 min-h-[48px] rounded-sm text-xs tracking-[0.18em] uppercase font-medium transition-colors shrink-0"
                >
                  <span>{outletCategory.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
