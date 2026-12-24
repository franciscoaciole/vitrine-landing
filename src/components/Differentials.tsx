// src/components/Differentials.tsx
import { product } from "@/config/product";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle index="04" label="Por que este" title={product.differentials.title} accent="de verdade." />

        <ol>
          {product.differentials.items.map((item, index) => (
            <li key={item.title} className="group border-t border-line last:border-b">
              <Reveal
                delay={index * 80}
                className="grid md:grid-cols-[120px_1fr_1.2fr] gap-2 md:gap-10 items-baseline py-8"
              >
                <span className="font-mono text-sm text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl md:text-4xl font-semibold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-2">
                  {item.title}
                </h3>
                <p className="text-muted md:text-lg">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
