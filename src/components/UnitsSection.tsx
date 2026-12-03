"use client";

import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Star,
  Car,
  Accessibility,
  Wifi,
  CreditCard,
} from "lucide-react";
import { UNITS, FACILITIES } from "@/data/business";

const FACILITY_ICONS = {
  parking: Car,
  accessibility: Accessibility,
  wifi: Wifi,
  payment: CreditCard,
} as const;

export function UnitsSection() {
  return (
    <section
      id="unidades"
      className="scroll-mt-24 bg-[#EFECE4] text-[#191614] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="section-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#191614]/12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#9E6B43] font-semibold">
              05 / TRÊS UNIDADES EM ITAPEMA - SC
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] font-normal text-[#191614]">
              Escolha a loja mais próxima{" "}
              <em className="italic text-[#9E6B43] font-normal">
                ou fale direto pelo WhatsApp
              </em>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5C554E] max-w-md leading-relaxed">
            Duas unidades em Morretes (Matriz e Ponta de Estoque) e uma filial em
            Meia Praia, todas com estacionamento gratuito e acessibilidade completa.
          </p>
        </div>

        <div className="stagger-group mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {UNITS.map((unit) => (
            <article
              key={unit.id}
              className={`stagger-item flex flex-col justify-between p-6 sm:p-8 rounded-sm border ${
                unit.isOutlet
                  ? "border-[#9E6B43]/50 bg-[#191614] text-[#F8F6F1]"
                  : "border-[#191614]/15 bg-[#F8F6F1] text-[#191614]"
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-current/12">
                  <span
                    className={`text-[10px] tracking-[0.2em] uppercase font-semibold ${
                      unit.isOutlet ? "text-[#C69A72]" : "text-[#9E6B43]"
                    }`}
                  >
                    {unit.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums">
                    <Star
                      className={`w-3.5 h-3.5 ${
                        unit.isOutlet
                          ? "fill-[#C69A72] text-[#C69A72]"
                          : "fill-[#9E6B43] text-[#9E6B43]"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{unit.rating}</span>
                    {unit.reviewCount ? (
                      <span
                        className={
                          unit.isOutlet ? "text-[#C7C0B6]" : "text-[#5C554E]"
                        }
                      >
                        ({unit.reviewCount})
                      </span>
                    ) : null}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-[1.7rem] leading-snug">
                    {unit.name}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                      unit.isOutlet ? "text-[#C7C0B6]" : "text-[#5C554E]"
                    }`}
                  >
                    {unit.highlightNote}
                  </p>
                </div>

                <div className="space-y-3 text-sm pt-1">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className={`w-4 h-4 mt-0.5 shrink-0 stroke-[1.75] ${
                        unit.isOutlet ? "text-[#C69A72]" : "text-[#9E6B43]"
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="leading-snug">{unit.address}</p>
                      {unit.landmark && (
                        <p
                          className={`text-xs mt-0.5 ${
                            unit.isOutlet ? "text-[#C69A72]" : "text-[#9E6B43]"
                          }`}
                        >
                          {unit.landmark}
                        </p>
                      )}
                      <p
                        className={`text-xs mt-0.5 tabular-nums ${
                          unit.isOutlet ? "text-[#C7C0B6]" : "text-[#5C554E]"
                        }`}
                      >
                        CEP {unit.cep}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className={`w-4 h-4 mt-0.5 shrink-0 stroke-[1.75] ${
                        unit.isOutlet ? "text-[#C69A72]" : "text-[#9E6B43]"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm tabular-nums space-y-0.5">
                      <p>{unit.hoursWeek}</p>
                      <p
                        className={
                          unit.isOutlet ? "text-[#C7C0B6]" : "text-[#5C554E]"
                        }
                      >
                        {unit.hoursSat}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone
                      className={`w-4 h-4 shrink-0 stroke-[1.75] ${
                        unit.isOutlet ? "text-[#C69A72]" : "text-[#9E6B43]"
                      }`}
                      aria-hidden="true"
                    />
                    <p className="font-medium tabular-nums">
                      {unit.phoneDisplay}
                      {unit.contactPerson ? ` (${unit.contactPerson})` : ""}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-current/12 flex flex-col gap-2.5">
                <a
                  href={unit.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 min-h-[46px] rounded-sm text-xs tracking-[0.16em] uppercase font-medium transition-colors ${
                    unit.isOutlet
                      ? "bg-[#9E6B43] hover:bg-[#835634] text-[#F8F6F1]"
                      : "bg-[#191614] hover:bg-[#9E6B43] text-[#F8F6F1]"
                  }`}
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  <span>
                    {unit.contactPerson
                      ? `WhatsApp (${unit.contactPerson})`
                      : `WhatsApp ${unit.shortName}`}
                  </span>
                </a>

                <a
                  href={unit.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full px-5 py-3 min-h-[44px] rounded-sm border text-xs tracking-[0.16em] uppercase font-medium transition-colors ${
                    unit.isOutlet
                      ? "border-white/20 hover:border-[#C69A72] text-[#F8F6F1]"
                      : "border-[#191614]/25 hover:border-[#9E6B43] hover:text-[#9E6B43] text-[#191614]"
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                  <span>Ver no Google Maps</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="section-reveal mt-10 p-6 sm:p-8 rounded-sm border border-[#191614]/12 bg-[#F8F6F1]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACILITIES.map((facility) => {
              const Icon = FACILITY_ICONS[facility.id];
              return (
                <div key={facility.id} className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-sm border border-[#191614]/12 bg-[#EFECE4] text-[#9E6B43] shrink-0">
                    <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-xs tracking-[0.14em] uppercase font-semibold text-[#191614]">
                      {facility.title}
                    </h4>
                    <p className="text-xs text-[#5C554E] mt-1 leading-relaxed">
                      {facility.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
