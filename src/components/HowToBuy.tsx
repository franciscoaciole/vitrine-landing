// src/components/HowToBuy.tsx
import { product } from "@/config/product";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function HowToBuy() {
  const { purchase } = product;

  return (
    <section id="como-comprar" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle
          index="05"
          label="Como comprar"
          title={purchase.title}
          accent={purchase.accent}
          intro={purchase.intro}
        />

        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:gap-16">
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {purchase.steps.map((step, index) => (
              <li key={step.title} className="bg-background">
                <Reveal delay={index * 100} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 p-6 md:p-8">
                  <span className="t-num text-3xl text-accent">{index + 1}</span>
                  <div>
                    <h3 className="t-h3">{step.title}</h3>
                    <p className="mt-2 text-muted">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={150} className="rounded-2xl border border-line bg-surface p-6 md:p-8 self-start">
            <h3 className="t-eyebrow text-accent">{purchase.boxTitle}</h3>
            <ul className="mt-6">
              {purchase.inTheBox.map((item) => (
                <li key={item} className="flex items-baseline gap-3 border-t border-line py-3 first:border-t-0 first:pt-0">
                  <span aria-hidden="true" className="h-1 w-1 shrink-0 translate-y-[-3px] rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
