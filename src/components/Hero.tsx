// src/components/Hero.tsx
import { product } from "@/config/product";
import FogScene from "@/components/FogScene";
import Laptop from "@/components/Laptop";

/** Cor de destaque da tela do notebook (siga a cor --accent do globals.css). */
const SCREEN_ACCENT = "#c9ad82";

export default function Hero() {
  const { hero, highlights, price } = product;
  const [first, second] = highlights.items;

  return (
    <section id="topo" className="relative min-h-[100svh] overflow-hidden flex flex-col">
      {/* Vitrine: cena nítida por baixo de um vidro embaçado */}
      <FogScene>
        <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_70%_45%,rgb(var(--accent-rgb)/0.16),transparent_70%)]" />
        <p
          aria-hidden="true"
          className="absolute inset-x-0 top-[16%] text-center font-display font-semibold uppercase leading-none tracking-[-0.05em] text-[21vw] text-white/[0.05] select-none"
        >
          {hero.bigWord}
        </p>
        <div className="absolute left-1/2 -translate-x-1/2 top-[13%] w-[88vw] md:left-auto md:translate-x-0 md:right-[4%] md:top-[18%] md:w-[50vw] max-w-[740px]">
          <Laptop
            className="w-full drop-shadow-[0_40px_80px_var(--shadow-deep)]"
            accent={SCREEN_ACCENT}
            body="#18181b"
          />
        </div>
      </FogScene>

      {/* Cartões de vidro com dados concretos */}
      <div className="pointer-events-none absolute z-10 inset-0 hidden md:block" aria-hidden="true">
        {price.value && (
          <div className="glass float-slow absolute left-[46%] top-[16%] rounded-xl px-5 py-4">
            <p className="t-eyebrow text-muted">Preço</p>
            <p className="mt-2 t-num text-2xl">{price.value}</p>
          </div>
        )}
        {first && (
          <div className="glass float-mid absolute right-[4%] top-[14%] rounded-xl px-5 py-4">
            <p className="t-eyebrow text-muted">{first.label}</p>
            <p className="mt-2 t-num text-2xl text-accent">{first.value}</p>
          </div>
        )}
        {second && (
          <div className="glass float-fast absolute right-[8%] top-[62%] rounded-xl px-5 py-4">
            <p className="t-eyebrow text-muted">{second.label}</p>
            <p className="mt-2 t-num text-2xl">{second.value}</p>
          </div>
        )}
      </div>

      {/* Texto acima do vidro (deixa o cursor passar para o vidro) */}
      <div className="relative z-10 pointer-events-none flex-1 flex flex-col justify-end px-6 md:px-12 pb-12 pt-28">
        <div className="max-w-[40rem]">
          <p className="t-eyebrow text-accent flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.badge}
          </p>
          <h1 className="t-display mt-6 [text-shadow:0_2px_30px_var(--shadow-text)]">
            {hero.headlineStart}{" "}
            <span className="accent-word">{hero.headlineHighlight}</span> {hero.headlineEnd}
          </h1>
          <p className="t-lead mt-6 max-w-md">{hero.subheadline}</p>
        </div>
      </div>

      <div className="relative z-10 border-t border-line px-6 md:px-12 py-4 flex justify-between t-eyebrow text-muted pointer-events-none">
        <span className="hidden md:inline">Passe o cursor para limpar o vidro</span>
        <span className="md:hidden">Arraste o dedo no vidro</span>
        <span>Role para ver de perto</span>
      </div>
    </section>
  );
}
