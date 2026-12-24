// src/components/Gallery.tsx
import Image from "next/image";
import { product } from "@/config/product";
import SectionTitle from "@/components/SectionTitle";

export default function Gallery() {
  const images = product.gallery;
  const total = String(images.length).padStart(2, "0");

  return (
    <section id="galeria" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle index="01" label="Galeria" title="Veja de perto," accent="sem filtro." />
      </div>

      <div
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 md:px-[max(3rem,calc((100vw-72rem)/2+3rem))] pb-6 [scrollbar-width:none]"
        tabIndex={0}
        aria-label="Fotos do produto, role para o lado"
      >
        {images.map((image, index) => (
          <figure
            key={image.src}
            className={`relative shrink-0 snap-center overflow-hidden rounded-3xl border border-line bg-white/[0.03] ${
              image.orientation === "portrait"
                ? "w-[70vw] md:w-[380px] aspect-[4/5]"
                : "w-[86vw] md:w-[640px] aspect-[16/10]"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 640px, 86vw"
              className="object-cover"
            />
            <figcaption className="absolute left-4 bottom-4 glass rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em]">
              {String(index + 1).padStart(2, "0")} / {total} · {image.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
