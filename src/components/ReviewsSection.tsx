"use client";

import { Star, Quote } from "lucide-react";
import { REVIEWS, UNITS } from "@/data/business";

export function ReviewsSection() {
  return (
    <section
      id="avaliacoes"
      className="scroll-mt-24 bg-[#F8F6F1] text-[#191614] py-16 sm:py-24 border-b border-[#191614]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="section-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#191614]/12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#9E6B43] font-semibold">
              04 / AVALIAÇÕES VERIFICADAS NO GOOGLE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal text-[#191614]">
              A reputação construída{" "}
              <em className="italic text-[#9E6B43] font-normal">
                na casa dos nossos clientes
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
            {UNITS.map((unit) => (
              <div
                key={unit.id}
                className="px-4 py-3 rounded-sm border border-[#191614]/12 bg-[#EFECE4]"
              >
                <div className="flex items-center gap-1.5 text-[#191614] tabular-nums">
                  <Star
                    className="w-4 h-4 fill-[#9E6B43] text-[#9E6B43]"
                    aria-hidden="true"
                  />
                  <span className="font-display text-2xl font-semibold">
                    {unit.rating}
                  </span>
                  {unit.reviewCount ? (
                    <span className="text-xs text-[#5C554E]">
                      ({unit.reviewCount} avaliações)
                    </span>
                  ) : (
                    <span className="text-xs text-[#5C554E]">(Nota máxima)</span>
                  )}
                </div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#5C554E] mt-1">
                  {unit.shortName}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="stagger-group mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, index) => (
            <article
              key={review.id}
              className={`stagger-item flex flex-col justify-between p-6 sm:p-7 rounded-sm border border-[#191614]/12 bg-white/70 ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#9E6B43]">
                    {review.category}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label="5 de 5 estrelas">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-[#9E6B43] text-[#9E6B43]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <Quote
                  className="w-5 h-5 text-[#9E6B43]/50 stroke-[1.5]"
                  aria-hidden="true"
                />

                <blockquote className="text-sm sm:text-[15px] text-[#191614] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#191614]/10 flex items-center justify-between text-xs text-[#5C554E]">
                <span>{review.unitContext}</span>
                <span className="tabular-nums font-medium text-[#191614]">
                  {review.date}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
