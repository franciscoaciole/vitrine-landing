// src/components/Specs.tsx
import { product } from "@/config/product";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function Specs() {
  return (
    <section id="ficha" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle
          index="02"
          label="Ficha técnica"
          title="Tudo o que importa,"
          accent="em detalhe."
          intro="Configuração completa, sem letra miúda."
        />

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {product.specs.groups.map((group, groupIndex) => (
            <Reveal key={group.category} delay={groupIndex * 120}>
              <h3 className="t-eyebrow text-accent mb-4">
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
