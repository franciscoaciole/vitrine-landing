// src/components/Highlights.tsx
import { product } from "@/config/product";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function Highlights() {
  const { title, subtitle, items } = product.highlights;

  return (
    <section className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle index="03" label={title} title={subtitle} />

        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-4">
          {items.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 100}
              className={`relative overflow-hidden rounded-3xl border border-line p-6 md:p-8 flex flex-col justify-between min-h-[180px] ${
                index === 0
                  ? "col-span-2 md:row-span-2 bg-accent text-background"
                  : "bg-white/[0.03]"
              }`}
            >
              <p
                className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                  index === 0 ? "text-background/70" : "text-muted"
                }`}
              >
                {item.label}
              </p>
              <div>
                <p
                  className={`font-semibold tracking-[-0.04em] leading-none ${
                    index === 0 ? "text-7xl md:text-[9rem]" : "text-4xl md:text-5xl"
                  }`}
                >
                  {item.value}
                </p>
                <p className={`mt-3 text-sm ${index === 0 ? "text-background/75" : "text-muted"}`}>
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
