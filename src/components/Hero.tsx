// src/components/Hero.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { product } from "@/config/product";
import HeroActions from "@/components/HeroActions";

/**
 * Topo com troca de produto: o visitante escolhe Notebook, Bicicleta ou Fone
 * e a foto, o título e o preço mudam na hora, mostrando que a página serve
 * para qualquer produto. Sem interação, os produtos se revezam sozinhos.
 */
export default function Hero() {
  const { hero } = product;
  const items = hero.showcase;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);

  // O revezamento automático só liga para quem não pediu menos movimento
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && items.length > 1) setAuto(true);
  }, [items.length]);

  function choose(index: number) {
    setAuto(false);
    setActive(index);
  }

  function next() {
    setActive((current) => (current + 1) % items.length);
  }

  // Setas do teclado andam entre os produtos, como um grupo de opções
  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const target = (active + step + items.length) % items.length;
    choose(target);
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("button");
    buttons[target]?.focus();
  }

  const current = items[active];

  return (
    <section
      id="topo"
      className="relative overflow-hidden px-6 pt-24 md:pt-28 pb-16 text-center"
    >
      {/* Holofote vindo de cima */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[90%] bg-[radial-gradient(38%_55%_at_50%_0%,rgb(var(--accent-rgb)/0.2),transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <h1 className="t-display md:!text-[clamp(3rem,5vw,4.6rem)]">
          <span className="sr-only">{current.lead} </span>
          <span aria-hidden="true" className="block">
            <span key={active} className="swap-in anim-shine inline-block">
              {current.lead}
            </span>
          </span>
          <span className="block">{hero.headlineRest}</span>
        </h1>
        <p className="t-lead mx-auto mt-5 max-w-xl">{hero.subheadline}</p>
        <HeroActions className="mt-7 justify-center" />

        {/* Troca de produto */}
        <div
          role="radiogroup"
          aria-label="Produto de exemplo"
          onKeyDown={onKeyDown}
          className="glass mx-auto mt-10 inline-flex rounded-full p-1"
        >
          {items.map((item, index) => {
            const isActive = index === active;
            return (
              <button
                key={item.label}
                type="button"
                role="radio"
                aria-checked={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => choose(index)}
                className={`relative overflow-hidden rounded-full px-4 sm:px-5 py-2 text-sm font-medium transition-colors ${
                  isActive ? "bg-foreground text-background" : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
                {isActive && auto && (
                  <span
                    key={`bar-${active}`}
                    aria-hidden="true"
                    onAnimationEnd={next}
                    className="swap-progress absolute inset-x-3 bottom-1 h-px origin-left bg-background/40"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Palco: o produto de exemplo */}
      <figure className="relative mx-auto mt-2 max-w-6xl">
        <div className="stage-rise relative aspect-[16/10] md:aspect-[16/7] overflow-hidden [mask-image:radial-gradient(65%_70%_at_50%_50%,var(--foreground)_50%,transparent_100%)]">
          {items.map((item, index) => (
            <Image
              key={item.image.src}
              src={item.image.src}
              alt={index === active ? item.image.alt : ""}
              aria-hidden={index !== active}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className={`photo-grade transition-[opacity,translate] duration-700 ease-out ${item.fit} ${
                index === active ? "opacity-100" : "opacity-0 translate-y-3"
              }`}
            />
          ))}
          <div aria-hidden="true" className="stage-sweep absolute inset-0" />
        </div>
        {/* Brilho no chão do palco */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[15%] -bottom-6 h-16 rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--accent-rgb)/0.25),transparent)] blur-xl"
        />
        <figcaption
          key={active}
          className="swap-in relative mt-6 flex flex-col items-center gap-2 md:flex-row md:justify-center md:gap-6"
        >
          <span className="text-muted">{current.example}</span>
          <span className="flex items-baseline gap-2">
            <span className="t-num text-2xl">{current.price}</span>
            <span className="text-sm text-muted">preço de exemplo</span>
          </span>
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
