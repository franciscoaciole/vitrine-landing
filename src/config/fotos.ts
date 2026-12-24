// src/config/fotos.ts
//
// Fotos dos produtos de exemplo, iguais nos três idiomas. Os textos
// alternativos ficam em textos/pt.ts, textos/en.ts e textos/es.ts.
// Para usar fotos suas, coloque os arquivos em public/images e troque o src
// (por exemplo "/images/produto-1.jpg"). Fotos suas não precisam de credit.

import type { GalleryImage } from "@/config/product";

type Foto = Omit<GalleryImage, "alt">;

interface FotosDoProduto {
  /** Foto principal do topo. */
  hero: Foto;
  /**
   * Classes de enquadramento da foto do topo (object-fit, posição, zoom e,
   * para foto com fundo claro ou cinza, uma máscara que apaga as bordas).
   */
  fit: string;
  gallery: Foto[];
}

const mascara =
  "[mask-image:radial-gradient(48%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)] md:[mask-image:radial-gradient(34%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)]";

export const fotos = {
  notebook: {
    hero: {
      src: "https://images.unsplash.com/photo-1606568156390-8f4edb5ef31f",
      credit: { name: "Ján Vlačuha", href: "https://unsplash.com/photos/7cSLfi5mWOA" },
    },
    fit: "object-cover object-[50%_55%] scale-[1.35] md:scale-[1.15]",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1776243365820-f64005e4a204",
        credit: { name: "Jayasahan Hansana", href: "https://unsplash.com/photos/_0y9JEOz_rg" },
      },
      {
        src: "https://images.unsplash.com/photo-1531297484001-80022131f5a1",
        orientation: "portrait",
        credit: { name: "Ales Nesetril", href: "https://unsplash.com/photos/Im7lZjxeLhg" },
      },
      {
        src: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2",
        credit: { name: "Andras Vas", href: "https://unsplash.com/photos/Bd7gNnWJBkU" },
      },
      {
        src: "https://images.unsplash.com/photo-1572509018340-1fc13b5df491",
        credit: { name: "Agung Raharja", href: "https://unsplash.com/photos/urbSCgUxfQ0" },
      },
    ],
  },
  bicicleta: {
    hero: {
      src: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7",
      credit: { name: "Mikkel Bech", href: "https://unsplash.com/photos/yjAFnkLtKY0" },
    },
    fit: `object-contain scale-[1.08] md:scale-100 ${mascara}`,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7",
        credit: { name: "Mikkel Bech", href: "https://unsplash.com/photos/yjAFnkLtKY0" },
      },
      {
        src: "https://images.unsplash.com/photo-1530143584546-02191bc84eb5",
        credit: { name: "Alessio Soggetti", href: "https://unsplash.com/photos/JQGGf6OuIdQ" },
      },
      {
        src: "https://images.unsplash.com/photo-1517263975512-e1e9172f466b",
        credit: { name: "Fidel Fernando", href: "https://unsplash.com/photos/ppe3kHC1RsE" },
      },
    ],
  },
  fone: {
    hero: {
      src: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29",
      credit: { name: "Frank Septillion", href: "https://unsplash.com/photos/Qrspubmx6kE" },
    },
    fit: `object-contain scale-[1.12] md:scale-[1.02] ${mascara}`,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29",
        credit: { name: "Frank Septillion", href: "https://unsplash.com/photos/Qrspubmx6kE" },
      },
      {
        src: "https://images.unsplash.com/photo-1585298723682-7115561c51b7",
        orientation: "portrait",
        credit: { name: "Sebastian Banasiewcz", href: "https://unsplash.com/photos/oXXc-s5nNy8" },
      },
      {
        src: "https://images.unsplash.com/photo-[REDACTED-PAN]",
        credit: { name: "Jason Leung", href: "https://unsplash.com/photos/xR4JHzr69Og" },
      },
    ],
  },
} satisfies Record<string, FotosDoProduto>;

/** Junta as fotos de um produto com os textos alternativos de um idioma. */
export function comFotos(produto: FotosDoProduto, altTopo: string, altsGaleria: string[]) {
  return {
    image: { ...produto.hero, alt: altTopo },
    fit: produto.fit,
    gallery: produto.gallery.map((foto, i) => ({ ...foto, alt: altsGaleria[i] ?? altTopo })),
  };
}
