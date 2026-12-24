// src/components/Faq.tsx
"use client";

import { site } from "@/config/product";
import { useItem } from "@/components/ProductContext";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function Faq() {
  const { faq } = site;
  const items = useItem().faq;

  return (
    <section id="duvidas" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle
          title={faq.title}
          accent={faq.accent}
          intro="Se a sua não estiver aqui, é só perguntar no WhatsApp."
        />

        <Reveal className="max-w-3xl">
          <div className="border-t border-line">
            {items.map((item) => (
              <details key={item.question} className="faq group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 t-h3 [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 pr-12 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
