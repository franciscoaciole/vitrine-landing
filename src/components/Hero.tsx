// src/components/Hero.tsx
import Image from "next/image";
import { product } from "@/config/product";
import AnimatedTitle from "@/components/AnimatedTitle";
import FogScene from "@/components/FogScene";
import HeroActions from "@/components/HeroActions";

/**
 * Topo "Vidro": a foto do produto de exemplo ocupa a tela atrás de um vidro
 * embaçado. O cursor limpa o vidro; no celular ele desembaça sozinho.
 */
export default function Hero() {
  const { hero, price } = product;

  return (
    <section id="topo" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 hero-zoom">
        <FogScene>
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[58%_30%] md:object-[72%_50%]"
          />
        </FogScene>
      </div>

      {/* Sombras para o texto ler bem sobre a foto */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent md:via-background/30" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r from-background/90 via-background/40 to-transparent" />

      <div className="pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-end px-6 md:px-12 pt-28 pb-10 md:pb-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[40rem]">
            <AnimatedTitle
              as="h1"
              className="t-display [text-shadow:0_2px_30px_var(--shadow-text)]"
              parts={[
                { text: hero.headlineStart },
                { text: hero.headlineHighlight, accent: true },
                { text: hero.headlineEnd },
              ]}
            />
            <p className="t-lead mt-5 max-w-lg">{hero.subheadline}</p>
            <HeroActions className="pointer-events-auto mt-8" />
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              {hero.perks.map((perk) => (
                <li key={perk} className="glass rounded-full px-3.5 py-1.5 text-foreground/90">
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          {/* Ficha do produto de exemplo */}
          <div className="glass rounded-2xl px-5 py-4 md:max-w-xs">
            <p className="text-sm text-muted">{hero.exampleLabel}</p>
            {price.value && (
              <p className="mt-2 flex items-baseline gap-3">
                <span className="t-num text-3xl">{price.value}</span>
                <span className="text-sm text-muted">preço de exemplo</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
