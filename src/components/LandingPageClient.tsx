"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AmbientesSection } from "./AmbientesSection";
import { DnaSection } from "./DnaSection";
import { ProcessSection } from "./ProcessSection";
import { ReviewsSection } from "./ReviewsSection";
import { UnitsSection } from "./UnitsSection";
import { FooterSection } from "./FooterSection";
import { WhatsAppSelector } from "./WhatsAppSelector";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function LandingPageClient() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [waModalOpen, setWaModalOpen] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        const reveals = gsap.utils.toArray<HTMLElement>(".section-reveal");
        reveals.forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        const groups = gsap.utils.toArray<HTMLElement>(".stagger-group");
        groups.forEach((group) => {
          const items = group.querySelectorAll(".stagger-item");
          if (!items.length) return;
          gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          });
        });

        if (typeof document !== "undefined" && document.fonts?.ready) {
          document.fonts.ready.then(() => {
            ScrollTrigger.refresh();
          });
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-reveal, .section-reveal, .stagger-item", {
          opacity: 1,
          y: 0,
        });
      });

      return () => mm.revert();
    },
    { scope: mainRef }
  );

  return (
    <div ref={mainRef} className="min-h-screen flex flex-col">
      <Navbar onOpenWhatsAppModal={() => setWaModalOpen(true)} />
      <main className="flex-1">
        <HeroSection onOpenWhatsAppModal={() => setWaModalOpen(true)} />
        <AmbientesSection />
        <DnaSection onOpenWhatsAppModal={() => setWaModalOpen(true)} />
        <ProcessSection />
        <ReviewsSection />
        <UnitsSection />
      </main>
      <FooterSection onOpenWhatsAppModal={() => setWaModalOpen(true)} />
      <WhatsAppSelector
        modalOpen={waModalOpen}
        onCloseModal={() => setWaModalOpen(false)}
        onOpenModal={() => setWaModalOpen(true)}
      />
    </div>
  );
}
