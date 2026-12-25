// src/components/Specs.tsx
"use client";

import { useItem, useSite } from "@/components/ProductContext";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function Specs() {
  const item = useItem();
  const { ui } = useSite();
  return (
    <section id="ficha" className="py-16 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle
          title={ui.specs.title}
          accent={ui.specs.accent}
          intro={ui.specs.intro}
        />

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {item.specs.map((group, groupIndex) => (
            <Reveal key={group.category} delay={groupIndex * 120}>
              <h3 className="t-h3 mb-2">
                {group.category}
              </h3>
              <dl>
                {group.items.map((item) => (
                  <div
                    key={item.label}
                    className="group flex items-baseline justify-between gap-6 border-b border-line py-4 hover:border-accent/60 transition-colors"
                  >
                    <dt className="text-muted">{item.label}</dt>
                    <dd className="text-right font-medium group-hover:text-accent transition-colors">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
