// src/config/product.ts
//
// Tipos do conteúdo, idiomas e o número do WhatsApp. Os textos ficam em
// src/config/textos (pt.ts é a base, en.ts e es.ts as traduções) e as fotos
// em src/config/fotos.ts. O número não fica em arquivo nenhum: ele vem da
// variável de ambiente NEXT_PUBLIC_WHATSAPP_NUMBER.
//
// `catalog` guarda um ou mais produtos. Com mais de um, o topo mostra botões
// para trocar de produto, e a página inteira (fotos, ficha, números, motivos,
// compra, dúvidas e preço) passa a mostrar o produto escolhido. Para vender
// um produto só, deixe um item em `catalog`.

// ---------- TIPOS ----------

export interface GalleryImage {
  src: string;
  alt: string;
  /** Crédito da foto (obrigatório se a foto não for sua). */
  credit?: { name: string; href: string };
  /** "portrait" para fotos em pé; ganha destaque no mosaico do desktop. */
  orientation?: "landscape" | "portrait";
}

export interface SpecGroup {
  category: string;
  items: { label: string; value: string }[];
}

export interface Highlight {
  value: string;
  label: string;
  detail: string;
}

export interface Differential {
  title: string;
  description: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Tudo o que muda de um produto para outro. */
export interface CatalogItem {
  /** Nome curto do botão de troca no topo (ex.: "Bicicleta"). */
  label: string;
  /** Começo do título do topo, em destaque (ex.: "Sua bicicleta"). */
  lead: string;
  /** Linha que apresenta o produto embaixo da foto do topo. */
  example: string;
  /** Foto principal do topo. */
  image: { src: string; alt: string; credit?: { name: string; href: string } };
  /**
   * Classes de enquadramento da foto do topo (object-fit, posição, zoom e,
   * para foto com fundo claro ou cinza, uma máscara que apaga as bordas).
   */
  fit: string;
  gallery: GalleryImage[];
  specs: SpecGroup[];
  highlights: Highlight[];
  differentials: Differential[];
  steps: Step[];
  inTheBox: string[];
  faq: FaqItem[];
  /** Deixe vazio para esconder o preço. */
  price: string;
  whatsappMessage: string;
}

/** Textos fixos da interface (menu, botões, títulos de seção, avisos). */
export interface UiText {
  nav: { aria: string; gallery: string; specs: string; howToBuy: string; faq: string; cta: string };
  language: { label: string };
  social: { linkedin: string; github: string };
  hero: { switchAria: string; examplePrice: string; seeExample: string; code: string };
  gallery: {
    title: string;
    accent: string;
    intro: string;
    stripAria: string;
    prev: string;
    next: string;
    pause: string;
    play: string;
    creditsPrefix: string;
    creditsSuffix: string;
  };
  specs: { title: string; accent: string; intro: string };
  differentials: { title: string; accent: string };
  faqIntro: string;
  /** Página 404. */
  notFound: { pageTitle: string; title: string; accent: string; text: string; button: string; photoBy: string };
  ctaPerks: string[];
  whatsappAria: string;
}

export interface SiteConfig {
  seo: {
    siteName: string;
    title: string;
    description: string;
    keywords: string[];
  };
  /** Nome curto do site, usado no menu. */
  shortName: string;
  hero: {
    /** Pontos curtos sobre o template, mostrados no topo. */
    perks: string[];
    /** Link do código do template (deixe vazio para esconder o botão). */
    repoUrl: string;
    /** Continuação do título, depois do começo de cada produto. */
    headlineRest: string;
    subheadline: string;
  };
  highlights: { subtitle: string };
  purchase: { title: string; accent: string; intro: string; boxTitle: string };
  faq: { title: string; accent: string };
  priceNote: string;
  cta: {
    title: string;
    text: string;
    buttonText: string;
    demoNotice: string;
  };
  footer: {
    line: string;
    owner: string;
  };
  ui: UiText;
  catalog: CatalogItem[];
}

// ---------- IDIOMAS ----------

export const LANGS = ["pt", "en", "es"] as const;
export type Lang = (typeof LANGS)[number];

/** Nome de cada idioma, escrito nele mesmo, e a etiqueta para o atributo lang. */
export const LANG_INFO: Record<Lang, { name: string; tag: string; path: string }> = {
  pt: { name: "Português", tag: "pt-BR", path: "/" },
  en: { name: "English", tag: "en", path: "/en" },
  es: { name: "Español", tag: "es", path: "/es" },
};

/** Perfis do autor, mostrados como ícones no menu e no rodapé. */
export const profiles = {
  linkedin: "https://www.linkedin.com/in/franciscoaciole-/",
  github: "https://github.com/franciscoaciole",
};

// ---------- NÚMERO DO WHATSAPP ----------

export const whatsappNumber = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""
).replace(/\D/g, "");

