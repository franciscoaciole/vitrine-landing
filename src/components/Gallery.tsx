// src/components/Gallery.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useItem, useProductChoice, useSite } from "@/components/ProductContext";
import SectionTitle from "@/components/SectionTitle";

const SPEED = 32; // pixels por segundo: devagar, para dar tempo de ver cada foto

/**
 * Galeria do produto. No celular, uma faixa para arrastar com o dedo. No
 * computador, a faixa ocupa a largura da tela e desliza sozinha, devagar,
 * de um lado para o outro e de volta, sem clique; as bordas somem num
 * degradê. O mouse em cima pausa. Quem pediu menos movimento recebe a faixa
 * parada, com rolagem lateral.
 */
export default function Gallery() {
  const item = useItem();
  const { ui } = useSite();
  const { index } = useProductChoice();
  const images = item.gallery;
  const frameRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState({ shift: 0, seconds: 0 });

  // Créditos da foto do topo e das fotos da galeria, numa linha só, sem repetir
  const credits = [item.image, ...images].filter(
    (image, position, list) =>
      image.credit && list.findIndex((other) => other.credit?.href === image.credit?.href) === position,
  );

  // No computador a faixa repete as fotos uma vez, para sempre ter caminho a percorrer
  const strip = [...images.map((image) => ({ image, copy: false })), ...images.map((image) => ({ image, copy: true }))];

  // Mede quanto a faixa passa da tela e ajusta a duração para manter a mesma velocidade
  useEffect(() => {
    const frame = frameRef.current;
    const track = trackRef.current;
    if (!frame || !track) return;
    const measure = () => {
      const shift = Math.max(0, track.scrollWidth - frame.clientWidth);
      setMotion({ shift, seconds: Math.max(14, shift / SPEED) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(track);
    return () => observer.disconnect();
  }, [index]);

  // Troca de produto: a faixa do celular volta para a primeira foto
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
  }, [index]);

  return (
    <section id="galeria" className="py-16 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle title={ui.gallery.title} accent={ui.gallery.accent} intro={ui.gallery.intro} />
      </div>

      <div
        ref={frameRef}
        className="gallery-frame group relative md:overflow-hidden"
        style={{ "--gallery-shift": `-${motion.shift}px`, "--gallery-time": `${motion.seconds}s` } as React.CSSProperties}
      >
        <div
          ref={trackRef}
          key={index}
          className={`flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 pb-6 md:w-max md:overflow-visible md:snap-none md:px-[max(3rem,calc((100vw-72rem)/2+3rem))] md:pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            motion.shift > 0 ? "gallery-glide" : ""
          }`}
          tabIndex={0}
          aria-label={ui.gallery.stripAria}
        >
          {strip.map(({ image, copy }) => (
            <figure
              key={`${image.src}-${copy ? "b" : "a"}`}
              aria-hidden={copy || undefined}
              className={`relative shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface md:aspect-[4/3] md:w-[420px] lg:w-[520px] ${
                copy ? "hidden md:block" : ""
              } ${image.orientation === "portrait" ? "w-[70vw] aspect-[4/5]" : "w-[86vw] aspect-[16/10]"}`}
            >
              <Image
                src={image.src}
                alt={copy ? "" : image.alt}
                fill
                sizes="(min-width: 1024px) 520px, (min-width: 768px) 420px, 86vw"
                quality={90}
                className="object-cover"
              />
              <figcaption className="absolute left-3 bottom-3 max-w-[calc(100%-1.5rem)] glass rounded-xl px-3 py-1.5 t-label leading-snug">
                {image.alt}
              </figcaption>
            </figure>
          ))}
        </div>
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
