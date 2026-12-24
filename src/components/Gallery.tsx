// src/components/Gallery.tsx
import Image from "next/image";
import { product } from "@/config/product";

export default function Gallery() {
  const images = product.gallery;
  // A primeira foto em pé (ou a primeira da lista) vira o destaque do mosaico.
  const featuredIndex = Math.max(
    0,
    images.findIndex((image) => image.orientation === "portrait")
  );
  const featured = images[featuredIndex];
  const others = images.filter((_, index) => index !== featuredIndex);

  if (!featured) return null;

  return (
    <section className="bg-neutral-950 text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Galeria
        </h2>

        {/* Mobile */}
        <div className="grid gap-6 md:hidden">
          {images.map((image) => (
            <div
              key={image.src}
              className={`relative rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 ${
                image.orientation === "portrait" ? "aspect-square" : "aspect-video"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                className={
                  image.orientation === "portrait"
                    ? "object-contain p-2"
                    : "object-cover object-center"
                }
              />
            </div>
          ))}
        </div>

        {/* Desktop */}
        <div className="hidden md:grid grid-cols-2 gap-6 h-[780px]">
          <div
            className="grid gap-6"
            style={{
              gridTemplateRows: `repeat(${Math.max(others.length, 1)}, minmax(0, 1fr))`,
            }}
          >
            {others.map((image) => (
              <div
                key={image.src}
                className="relative rounded-2xl overflow-hidden border border-neutral-800"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-neutral-800">
            <Image
              src={featured.src}
              alt={featured.alt}
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
