// src/components/HeroActions.tsx
"use client";

import { useSite } from "@/components/ProductContext";

/** Botões do topo: ver o exemplo na página e abrir o código do template. */
export default function HeroActions({ className = "" }: { className?: string }) {
  const { hero, ui } = useSite();
  return (
    <div className={`flex flex-col items-stretch gap-3 sm:flex-row sm:items-center ${className}`}>
      <a
        href="#galeria"
        className="group inline-flex items-center justify-between gap-3 sm:justify-start rounded-full bg-foreground text-background font-medium pl-6 pr-2 py-2 transition-colors hover:bg-accent"
      >
        {ui.hero.seeExample}
        <span className="grid h-9 w-9 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:translate-y-0.5">
          ↓
        </span>
      </a>
      {hero.repoUrl && (
        <a
          href={hero.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass inline-flex items-center justify-center rounded-full px-6 py-3.5 font-medium transition-colors hover:text-accent"
        >
          {ui.hero.code}
        </a>
      )}
    </div>
  );
}
