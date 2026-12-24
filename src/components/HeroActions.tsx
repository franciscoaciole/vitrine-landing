// src/components/HeroActions.tsx
import { product } from "@/config/product";

/** Botões do topo: ver o exemplo na página e abrir o código do template. */
export default function HeroActions({ className = "" }: { className?: string }) {
  const { hero } = product;
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href="#galeria"
        className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background font-medium pl-6 pr-2 py-2 transition-colors hover:bg-accent"
      >
        Ver o exemplo
        <span className="grid h-9 w-9 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:translate-y-0.5">
          ↓
        </span>
      </a>
      {hero.repoUrl && (
        <a
          href={hero.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass inline-flex items-center rounded-full px-6 py-3.5 font-medium transition-colors hover:text-accent"
        >
          Código no GitHub
        </a>
      )}
    </div>
  );
}
