// src/components/Highlights.tsx
"use client";

import { site } from "@/config/product";
import { useItem } from "@/components/ProductContext";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function Highlights() {
  const { subtitle } = site.highlights;
  const items = useItem().highlights;

  return (
    <section className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle title={subtitle} />

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-line">
          {items.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 100}
              className={`py-8 md:py-10 pr-6 ${index > 0 ? "md:border-l md:pl-8" : ""} ${
                index % 2 === 1 ? "border-l pl-6 md:pl-8" : ""
              } border-line ${index > 1 ? "border-t md:border-t-0" : ""}`}
            >
              <p className="t-label text-muted">{item.label}</p>
              <p className={`t-num mt-6 text-5xl md:text-6xl ${index === 0 ? "text-accent" : ""}`}>
                {item.value}
              </p>
              <p className="mt-4 text-[0.95rem] text-muted leading-snug">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
