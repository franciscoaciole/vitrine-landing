// src/components/FinalCTA.tsx
"use client";

import AnimatedTitle from "@/components/AnimatedTitle";
import { useItem, useSite } from "@/components/ProductContext";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function FinalCTA() {
  const { cta, priceNote, ui } = useSite();
  const { price } = useItem();

  return (
    <section id="contato" className="px-4 md:px-12 py-16 md:py-24">
      <div className="relative mx-auto max-w-[calc(72rem-6rem)] overflow-hidden rounded-[2rem] border border-line bg-[radial-gradient(80%_120%_at_50%_0%,rgb(var(--accent-rgb)/0.12),transparent_60%)] px-6 py-14 md:py-28 text-center">
        <AnimatedTitle className="t-h2 max-w-3xl mx-auto" parts={[{ text: cta.title }]} />
        <p className="t-lead mt-5 max-w-xl mx-auto">{cta.text}</p>

        {price && (
          <div className="mt-12">
            <p className="t-num text-5xl sm:text-6xl md:text-7xl">{price}</p>
            {priceNote && <p className="mt-3 text-sm text-muted">{priceNote}</p>}
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-6">
          <WhatsAppButton origem="contato" />
        </div>

        <ul className="mt-10 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-3 text-sm text-muted">
          {ui.ctaPerks.map((perk) => (
            <li key={perk}>{perk}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
