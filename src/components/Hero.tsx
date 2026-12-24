// src/components/Hero.tsx
import { product } from "@/config/product";
import FogScene from "@/components/FogScene";
import Laptop from "@/components/Laptop";

export default function Hero() {
  const { hero, highlights, price } = product;
  const [first, second] = highlights.items;

  return (
    <section id="topo" className="relative min-h-[100svh] overflow-hidden flex flex-col">
      {/* Vitrine: cena nítida por baixo de um vidro embaçado */}
      <FogScene>
        <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_68%_45%,rgba(198,255,61,0.2),transparent_70%)]" />
        <p
          aria-hidden="true"
          className="absolute inset-x-0 top-[16%] text-center font-bold uppercase leading-none tracking-[-0.06em] text-[22vw] text-white/[0.08] select-none"
        >
          {hero.bigWord}
        </p>
        <div className="absolute left-1/2 -translate-x-1/2 top-[15%] w-[88vw] md:left-auto md:translate-x-0 md:right-[4%] md:top-[18%] md:w-[52vw] max-w-[760px]">
          <Laptop className="w-full drop-shadow-[0_40px_80px_rgba(198,255,61,0.22)]" />
        </div>
      </FogScene>

      {/* Cartões de vidro com dados concretos */}
      <div className="pointer-events-none absolute z-10 inset-0 hidden md:block" aria-hidden="true">
        {price.value && (
          <div className="glass float-slow absolute left-[46%] top-[16%] rounded-2xl px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">Preço</p>
            <p className="mt-1 text-2xl font-semibold">{price.value}</p>
          </div>
        )}
        {first && (
          <div className="glass float-mid absolute right-[4%] top-[14%] rounded-2xl px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">{first.label}</p>
            <p className="mt-1 text-2xl font-semibold text-accent">{first.value}</p>
          </div>
        )}
        {second && (
          <div className="glass float-fast absolute right-[8%] top-[62%] rounded-2xl px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">{second.label}</p>
            <p className="mt-1 text-2xl font-semibold">{second.value}</p>
          </div>
        )}
      </div>

      {/* Texto acima do vidro (deixa o cursor passar para o vidro) */}
      <div className="relative z-10 pointer-events-none flex-1 flex flex-col justify-end px-6 md:px-12 pb-10 pt-28">
        <div className="max-w-[44rem]">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            {hero.badge}
          </span>
          <h1 className="mt-5 text-[12.5vw] md:text-[5.4rem] font-semibold leading-[0.92] tracking-[-0.04em] [text-shadow:0_2px_30px_rgba(0,0,0,0.5)]">
            {hero.headlineStart}{" "}
            <em className="font-serif font-normal italic text-accent tracking-normal">{hero.headlineHighlight}</em>{" "}
            {hero.headlineEnd}
          </h1>
          <p className="mt-6 text-foreground/75 text-base md:text-lg max-w-md">{hero.subheadline}</p>
        </div>
      </div>

      <div className="relative z-10 border-t border-line px-6 md:px-12 py-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60 pointer-events-none">
        <span className="hidden md:inline">Passe o cursor para limpar o vidro</span>
        <span className="md:hidden">Arraste o dedo no vidro</span>
        <span>Role para ver de perto ↓</span>
      </div>
    </section>
  );
}
