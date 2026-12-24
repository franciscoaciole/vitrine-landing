// src/components/Hero.tsx
import Image from "next/image";
import { product } from "@/config/product";
import AnimatedTitle from "@/components/AnimatedTitle";
import HeroActions from "@/components/HeroActions";

/**
 * Topo "Palco": título no centro e o produto de exemplo sob um holofote,
 * subindo ao palco quando a página abre.
 */
export default function Hero() {
  const { hero, price } = product;

  return (
    <section id="topo" className="relative overflow-hidden px-6 pt-24 md:pt-28 pb-16 text-center">
      {/* Holofote vindo de cima */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[90%] bg-[radial-gradient(38%_55%_at_50%_0%,rgb(var(--accent-rgb)/0.2),transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <AnimatedTitle
          as="h1"
          className="t-display md:!text-[clamp(3rem,5vw,4.6rem)]"
          parts={[
            { text: hero.headlineStart },
            { text: hero.headlineHighlight, accent: true },
            { text: hero.headlineEnd },
          ]}
        />
        <p className="t-lead mx-auto mt-5 max-w-xl">{hero.subheadline}</p>
        <HeroActions className="mt-7 justify-center" />
      </div>

      {/* Palco: o produto de exemplo */}
      <figure className="relative mx-auto -mt-2 md:-mt-6 max-w-6xl">
        <div className="stage-rise relative aspect-[16/10] md:aspect-[16/7] overflow-hidden [mask-image:radial-gradient(65%_70%_at_50%_50%,#000_50%,transparent_100%)]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover object-[50%_55%] scale-[1.35] md:scale-[1.15]"
          />
          <div aria-hidden="true" className="stage-sweep absolute inset-0" />
        </div>
        {/* Brilho no chão do palco */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[15%] -bottom-6 h-16 rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--accent-rgb)/0.25),transparent)] blur-xl"
        />
        <figcaption className="relative mt-6 flex flex-col items-center gap-2 md:flex-row md:justify-center md:gap-6">
          <span className="text-muted">{hero.exampleLabel}</span>
          {price.value && (
            <span className="flex items-baseline gap-2">
              <span className="t-num text-2xl">{price.value}</span>
              <span className="text-sm text-muted">preço de exemplo</span>
            </span>
          )}
        </figcaption>
      </figure>

      <ul className="relative mt-10 flex flex-wrap justify-center gap-2 text-sm">
        {hero.perks.map((perk) => (
          <li key={perk} className="glass rounded-full px-3.5 py-1.5 text-foreground/90">
            {perk}
          </li>
        ))}
      </ul>
    </section>
  );
}
