// src/components/Gallery.tsx
import Image from "next/image";
import { product } from "@/config/product";
import SectionTitle from "@/components/SectionTitle";

export default function Gallery() {
  const images = product.gallery;
  // Créditos da foto do topo e das fotos da galeria, numa linha só
  const credits = [...product.hero.showcase.map((item) => ({ ...item.image })), ...images].filter(
    (image) => image.credit,
  );

  return (
    <section id="galeria" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle
          title="Veja de perto,"
          accent="sem filtro."
          intro="Fotos reais do produto, do jeito que ele vai chegar até você."
        />
      </div>

      <div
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
            <figcaption className="absolute left-4 bottom-4 glass rounded-full px-3 py-1.5 t-label">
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
