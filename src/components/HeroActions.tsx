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
        className="group inline-flex items-center justify-center gap-2 rounded-full border border-foreground bg-foreground px-6 py-3.5 font-medium text-background transition-colors hover:border-accent hover:bg-accent"
      >
        {ui.hero.seeExample}
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="transition-transform duration-300 group-hover:translate-y-0.5">
          <path d="M8 3v10m0 0 4-4m-4 4-4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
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
