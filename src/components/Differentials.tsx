// src/components/Differentials.tsx
"use client";

import { useItem } from "@/components/ProductContext";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function Differentials() {
  const items = useItem().differentials;
  return (
    <section id="diferenciais" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle title="Quatro motivos" accent="para levar." />

        <ol>
          {items.map((item, index) => (
            <li key={item.title} className="group border-t border-line last:border-b">
              <Reveal
                delay={index * 80}
                className="grid md:grid-cols-[1fr_1.2fr] gap-2 md:gap-10 items-baseline py-8"
              >
                <h3 className="t-h3 transition-transform duration-500 group-hover:translate-x-2">
                  {item.title}
                </h3>
                <p className="text-muted">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
