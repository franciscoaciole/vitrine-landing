// src/components/Hero.tsx
import { product } from "@/config/product";
import FogGlass from "@/components/FogGlass";
import Laptop from "@/components/Laptop";

export default function Hero() {
  const { hero, highlights, price } = product;
  const [first, second] = highlights.items;

  return (
    <section
      id="topo"
      className="relative min-h-[100svh] overflow-hidden flex flex-col"
    >
      {/* Cena da vitrine: luz, palavra gigante e produto */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_55%,rgba(198,255,61,0.18),transparent_70%)]" />
        <p className="absolute inset-x-0 top-[26%] text-center font-bold uppercase leading-none tracking-[-0.06em] text-[22vw] text-white/[0.07] select-none">
          {hero.bigWord}
        </p>
        <div className="absolute inset-x-0 top-[24%] md:top-[20%] flex justify-center px-6">
          <Laptop className="w-full max-w-[760px] drop-shadow-[0_40px_80px_rgba(198,255,61,0.18)]" />
        </div>
      </div>

      {/* Vidro embaçado por cima da cena */}
      <FogGlass />

      {/* Conteúdo acima do vidro */}
      <div className="relative z-10 pointer-events-none flex-1 flex flex-col justify-end px-6 md:px-12 pb-10 pt-28">
        <div className="max-w-6xl w-full mx-auto grid md:grid-cols-[1.3fr_1fr] gap-10 items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              {hero.badge}
            </span>
            <h1 className="mt-5 text-[13vw] md:text-[5.6rem] font-semibold leading-[0.92] tracking-[-0.04em]">
              {hero.headlineStart}{" "}
              <em className="font-serif font-normal italic text-accent tracking-normal">
                {hero.headlineHighlight}
              </em>{" "}
              {hero.headlineEnd}
            </h1>
          </div>
          <p className="text-foreground/70 text-base md:text-lg max-w-md md:justify-self-end">
            {hero.subheadline}
          </p>
        </div>
      </div>

      {/* Cartões de vidro com dados concretos */}
      <div className="pointer-events-none absolute z-10 inset-0 hidden md:block" aria-hidden="true">
        {price.value && (
          <div className="glass float-slow absolute left-[8%] top-[30%] rounded-2xl px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Preço</p>
            <p className="mt-1 text-2xl font-semibold">{price.value}</p>
          </div>
        )}
        {first && (
          <div className="glass float-mid absolute right-[9%] top-[26%] rounded-2xl px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{first.label}</p>
            <p className="mt-1 text-2xl font-semibold text-accent">{first.value}</p>
          </div>
        )}
        {second && (
          <div className="glass float-fast absolute right-[16%] top-[48%] rounded-2xl px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{second.label}</p>
            <p className="mt-1 text-2xl font-semibold">{second.value}</p>
          </div>
        )}
      </div>

      <div className="relative z-10 border-t border-line px-6 md:px-12 py-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted pointer-events-none">
        <span className="hidden md:inline">Passe o cursor no vidro</span>
        <span className="md:hidden">Arraste o dedo no vidro</span>
        <span>Role para ver de perto ↓</span>
      </div>
    </section>
  );
}
