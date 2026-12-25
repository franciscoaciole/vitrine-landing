// src/components/Hero.tsx
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useProductChoice, useSite } from "@/components/ProductContext";
import HeroActions from "@/components/HeroActions";

/**
 * Topo com troca de produto: o visitante escolhe Notebook, Bicicleta ou Fone
 * e a página inteira passa a mostrar esse produto, provando que serve para
 * qualquer um. Sem interação, os produtos se revezam enquanto o topo está
 * na tela; depois de rolar ou tocar, o revezamento para.
 */
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

export default function Hero() {
  const site = useSite();
  const { hero, ui } = site;
  const items = site.catalog;
  const { index: active, setIndex: setActive } = useProductChoice();
  const [stopped, setStopped] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // O revezamento automático só liga para quem não pediu menos movimento (no servidor, fica parado)
  const reduceMotion = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => true);
  const auto = !stopped && !reduceMotion && items.length > 1;

  // Saiu do topo: o revezamento para de vez, para a página não mudar enquanto a pessoa lê
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.35) setStopped(true);
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function choose(index: number) {
    setStopped(true);
    setActive(index);
  }

  function next() {
    setActive((active + 1) % items.length);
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
      ref={sectionRef}
      className="relative overflow-hidden px-6 pt-28 md:pt-32 pb-14 md:pb-16 text-center"
    >
      {/* Holofote vindo de cima */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[90%] bg-[radial-gradient(38%_55%_at_50%_0%,rgb(var(--accent-rgb)/0.2),transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl lg:max-w-6xl">
        {/* Hierarquia no celular: o produto grande, a promessa menor em duas linhas equilibradas.
            No computador as duas linhas ficam do mesmo tamanho. */}
        <h1 className="t-display">
          <span className="sr-only">{current.lead} </span>
          <span
            aria-hidden="true"
            className="block text-[clamp(2.25rem,10.4vw,3rem)] tracking-[-0.03em] sm:text-[3.4rem] md:text-[4.2rem] lg:text-[clamp(3.2rem,4.3vw,4.1rem)] lg:tracking-[-0.035em]"
          >
            <span key={active} className="swap-in anim-shine inline-block">
              {current.lead}
            </span>
          </span>
          <span className="mx-auto mt-2 block max-w-[22rem] text-[clamp(1.375rem,6.4vw,1.75rem)] leading-[1.12] tracking-[-0.02em] sm:max-w-xl sm:text-[2.2rem] md:mt-3 md:max-w-3xl md:text-[2.8rem] lg:mt-0 lg:max-w-none lg:whitespace-nowrap lg:text-[clamp(3.2rem,4.3vw,4.1rem)] lg:leading-[0.98] lg:tracking-[-0.035em]">
            {hero.headlineRest}
          </span>
        </h1>
        <p className="t-lead mx-auto mt-5 max-w-[21rem] !text-[0.9375rem] sm:max-w-md md:!text-[1.0625rem] lg:max-w-lg">{hero.subheadline}</p>
        <HeroActions className="mx-auto mt-7 max-w-[19rem] justify-center sm:max-w-none" />

        {/* Troca de produto (só aparece com mais de um produto no catálogo) */}
        {items.length > 1 && (
        <div
          role="radiogroup"
          aria-label={ui.hero.switchAria}
          onKeyDown={onKeyDown}
          className="glass mx-auto mt-9 md:mt-10 inline-flex rounded-full p-1"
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
        )}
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
              // Acima de 100vw por causa do zoom (scale) de cada foto
              sizes="(min-width: 1152px) 1920px, (min-width: 768px) 115vw, 135vw"
              quality={100}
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
          {current.price && (
            <span className="flex items-baseline gap-2">
              <span className="t-num text-2xl">{current.price}</span>
              <span className="text-sm text-muted">{ui.hero.examplePrice}</span>
            </span>
          )}
        </figcaption>
      </figure>

      <ul className="relative mx-auto mt-8 flex max-w-[22rem] flex-wrap justify-center gap-1.5 text-[0.8125rem] sm:max-w-none md:mt-10 md:gap-2 md:text-sm">
        {hero.perks.map((perk) => (
          <li key={perk} className="glass rounded-full px-3 py-1 text-foreground/90 md:px-3.5 md:py-1.5">
            {perk}
          </li>
        ))}
      </ul>
    </section>
  );
}
