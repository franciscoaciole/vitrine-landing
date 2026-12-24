// src/components/Gallery.tsx
"use client";

import Image from "next/image";
import { useItem, useProductChoice } from "@/components/ProductContext";
import SectionTitle from "@/components/SectionTitle";

export default function Gallery() {
  const item = useItem();
  const { index } = useProductChoice();
  const images = item.gallery;
  // Créditos da foto do topo e das fotos da galeria, numa linha só, sem repetir
  const credits = [item.image, ...images].filter(
    (image, position, list) =>
      image.credit && list.findIndex((other) => other.credit?.href === image.credit?.href) === position,
  );

  return (
    <section id="galeria" className="py-16 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle
          title="Veja de perto,"
          accent="sem filtro."
          intro="Fotos reais do produto, do jeito que ele vai chegar até você."
        />
      </div>

      <div
        key={index}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 md:px-[max(3rem,calc((100vw-72rem)/2+3rem))] pb-6 [scrollbar-width:none]"
        tabIndex={0}
        aria-
      >
        {images.map((image) => (
          <figure
            key={image.src}
            className={`relative shrink-0 snap-center overflow-hidden rounded-2xl border border-line bg-surface ${
              image.orientation === "portrait"
                ? "w-[70vw] md:w-[380px] aspect-[4/5]"
                : "w-[86vw] md:w-[640px] aspect-[16/10]"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                image.orientation === "portrait"
                  ? "(min-width: 768px) 380px, 70vw"
                  : "(min-width: 768px) 640px, 86vw"
              }
              className="object-cover"
            />
            <figcaption className="absolute left-3 bottom-3 max-w-[calc(100%-1.5rem)] glass rounded-xl px-3 py-1.5 t-label leading-snug">
              {image.alt}
            </figcaption>
          </figure>
        ))}
      </div>

      {credits.length > 0 && (
        <p className="max-w-6xl mx-auto px-6 md:px-12 mt-2 text-sm text-muted">
          Fotos:{" "}
          {credits.map((image, index, list) => (
              <span key={image.src}>
                <a
                  href={image.credit!.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 hover:text-foreground"
                >
                  {image.credit!.name}
                </a>
                {index < list.length - 1 ? ", " : " no Unsplash."}
              </span>
            ))}
        </p>
      )}
    </section>
  );
}
