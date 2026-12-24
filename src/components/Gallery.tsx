// src/components/Gallery.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useItem, useProductChoice, useSite } from "@/components/ProductContext";
import SectionTitle from "@/components/SectionTitle";

const AUTO_MS = 4000;

/**
 * Galeria do produto. No celular, uma faixa para arrastar com o dedo. No
 * computador, duas fotos inteiras por vez, dentro da largura do conteúdo, que
 * passam sozinhas a cada 4 segundos; o mouse em cima ou o foco do teclado
 * pausam, e as setas avançam e voltam.
 */
export default function Gallery() {
  const item = useItem();
  const { ui } = useSite();
  const { index } = useProductChoice();
  const images = item.gallery;
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  // Créditos da foto do topo e das fotos da galeria, numa linha só, sem repetir
  const credits = [item.image, ...images].filter(
    (image, position, list) =>
      image.credit && list.findIndex((other) => other.credit?.href === image.credit?.href) === position,
  );

  function step(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("figure");
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = card.offsetWidth + gap;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const atStart = track.scrollLeft <= 4;
    if (direction === 1 && atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
    else if (direction === -1 && atStart) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
    else track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  // Só passa sozinha no computador, com a galeria na tela e sem pedido de menos movimento
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduce || paused || !visible || images.length < 3) return;
    const timer = window.setInterval(() => step(1), AUTO_MS);
    return () => window.clearInterval(timer);
  }, [paused, visible, images.length, index]);

  // Troca de produto: a faixa volta para a primeira foto
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
  }, [index]);

  return (
    <section id="galeria" className="py-16 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle title={ui.gallery.title} accent={ui.gallery.accent} intro={ui.gallery.intro} />
      </div>

      <div
        className="relative md:max-w-6xl md:mx-auto md:px-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-6 md:scroll-px-0 px-6 md:px-0 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          aria-label={ui.gallery.stripAria}
        >
          {images.map((image) => (
            <figure
              key={image.src}
              className={`relative shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface md:w-[calc((100%-1.25rem)/2)] md:aspect-[4/3] ${
                image.orientation === "portrait" ? "w-[70vw] aspect-[4/5]" : "w-[86vw] aspect-[16/10]"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1152px) 640px, (min-width: 768px) 50vw, 86vw"
                quality={90}
                className="object-cover"
              />
              <figcaption className="absolute left-3 bottom-3 max-w-[calc(100%-1.5rem)] glass rounded-xl px-3 py-1.5 t-label leading-snug">
                {image.alt}
              </figcaption>
            </figure>
          ))}
        </div>

        {images.length > 2 && (
          <div className="hidden md:flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={ui.gallery.prev}
              className="glass grid h-11 w-11 place-items-center rounded-full text-foreground transition-colors hover:text-accent"
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={ui.gallery.next}
              className="glass grid h-11 w-11 place-items-center rounded-full text-foreground transition-colors hover:text-accent"
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        )}
      </div>

      {credits.length > 0 && (
        <p className="max-w-6xl mx-auto px-6 md:px-12 mt-2 text-sm text-muted">
          {ui.gallery.creditsPrefix}{" "}
          {credits.map((image, position, list) => (
            <span key={image.src}>
              <a
                href={image.credit!.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 hover:text-foreground"
              >
                {image.credit!.name}
              </a>
              {position < list.length - 1 ? ", " : ` ${ui.gallery.creditsSuffix}`}
            </span>
          ))}
        </p>
      )}
    </section>
  );
}
