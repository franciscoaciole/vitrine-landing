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
      src: "/images/notebook-1.jpg",
      credit: { name: "Ján Vlačuha", href: "https://unsplash.com/photos/7cSLfi5mWOA" },
    },
    fit: "object-cover object-[50%_55%] scale-[1.35] md:scale-[1.15]",
    gallery: [
      {
        src: "/images/notebook-2.jpg",
        credit: { name: "Jayasahan Hansana", href: "https://unsplash.com/photos/_0y9JEOz_rg" },
      },
      {
        src: "/images/notebook-3.jpg",
        orientation: "portrait",
        credit: { name: "Ales Nesetril", href: "https://unsplash.com/photos/Im7lZjxeLhg" },
      },
      {
        src: "/images/notebook-4.jpg",
        credit: { name: "Andras Vas", href: "https://unsplash.com/photos/Bd7gNnWJBkU" },
      },
      {
        src: "/images/notebook-5.jpg",
        credit: { name: "Agung Raharja", href: "https://unsplash.com/photos/urbSCgUxfQ0" },
      },
    ],
  },
  bicicleta: {
    hero: {
      src: "/images/bicicleta-1.jpg",
      credit: { name: "Mikkel Bech", href: "https://unsplash.com/photos/yjAFnkLtKY0" },
    },
    fit: `object-contain scale-[1.08] md:scale-100 ${mascara}`,
    gallery: [
      {
        src: "/images/bicicleta-1.jpg",
        credit: { name: "Mikkel Bech", href: "https://unsplash.com/photos/yjAFnkLtKY0" },
      },
      {
        src: "/images/bicicleta-2.jpg",
        credit: { name: "Alessio Soggetti", href: "https://unsplash.com/photos/JQGGf6OuIdQ" },
      },
      {
        src: "/images/bicicleta-3.jpg",
        credit: { name: "Fidel Fernando", href: "https://unsplash.com/photos/ppe3kHC1RsE" },
      },
    ],
  },
  fone: {
    hero: {
      src: "/images/fone-1.jpg",
      credit: { name: "Frank Septillion", href: "https://unsplash.com/photos/Qrspubmx6kE" },
    },
    fit: `object-contain scale-[1.12] md:scale-[1.02] ${mascara}`,
    gallery: [
      {
        src: "/images/fone-1.jpg",
        credit: { name: "Frank Septillion", href: "https://unsplash.com/photos/Qrspubmx6kE" },
      },
      {
        src: "/images/fone-2.jpg",
        orientation: "portrait",
        credit: { name: "Sebastian Banasiewcz", href: "https://unsplash.com/photos/oXXc-s5nNy8" },
      },
      {
        src: "/images/fone-3.jpg",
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
