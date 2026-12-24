// src/config/product.ts
//
// Este é o único arquivo que você precisa editar para vender outro produto.
// Troque os textos, as fotos e as listas abaixo. O número do WhatsApp não fica
// aqui: ele vem da variável de ambiente NEXT_PUBLIC_WHATSAPP_NUMBER.

// ---------- TIPOS ----------

export interface GalleryImage {
  src: string;
  alt: string;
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

export interface ProductConfig {
  seo: {
    siteName: string;
    title: string;
    description: string;
    keywords: string[];
  };
  /** Nome curto do produto, usado no menu e em rótulos. */
  shortName: string;
  hero: {
    badge: string;
    /** Palavra gigante que fica atrás do produto. */
    bigWord: string;
    headlineStart: string;
    headlineHighlight: string;
    headlineEnd: string;
    subheadline: string;
  };
  gallery: GalleryImage[];
  specs: {
    title: string;
    groups: SpecGroup[];
  };
  highlights: {
    title: string;
    subtitle: string;
    items: Highlight[];
  };
  differentials: {
    title: string;
    items: Differential[];
  };
  /** Deixe value vazio para esconder o preço. */
  price: {
    value: string;
    note: string;
  };
  cta: {
    title: string;
    text: string;
    buttonText: string;
    whatsappMessage: string;
    demoNotice: string;
  };
  footer: {
    line: string;
    owner: string;
  };
}

// ---------- NÚMERO DO WHATSAPP ----------

export const whatsappNumber = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""
).replace(/\D/g, "");

// ---------- DADOS DO PRODUTO (exemplo) ----------

export const product: ProductConfig = {
  seo: {
    siteName: "Landing de Venda",
    title: "Notebook 14\" Ultrafino | Fale no WhatsApp",
    description:
      "Notebook ultrafino de 14 polegadas com 16 GB de RAM, SSD de 512 GB e bateria para o dia todo. Tire suas dúvidas direto no WhatsApp.",
    keywords: [
      "notebook ultrafino",
      "notebook 14 polegadas",
      "notebook 16gb",
      "comprar notebook",
    ],
  },
  shortName: "Notebook 14\"",
  hero: {
    badge: "Disponível para venda",
    bigWord: "Ultrafino",
    headlineStart: "Leve, rápido e pronto para",
    headlineHighlight: "acompanhar",
    headlineEnd: "o seu dia.",
    subheadline:
      "Notebook de 14 polegadas com 16 GB de RAM, SSD de 512 GB e bateria para o dia inteiro, em um corpo de 1,3 kg.",
  },
  gallery: [
    { src: "/images/produto-1.jpg", alt: "Notebook aberto visto de frente" },
    {
      src: "/images/produto-2.jpg",
      alt: "Notebook fechado visto de lado",
      orientation: "portrait",
    },
    { src: "/images/produto-3.jpg", alt: "Detalhe do teclado e do touchpad" },
    { src: "/images/produto-4.jpg", alt: "Portas laterais do notebook" },
  ],
  specs: {
    title: "Especificações Técnicas",
    groups: [
      {
        category: "Desempenho",
        items: [
          { label: "Processador", value: "8 núcleos" },
          { label: "Memória RAM", value: "16 GB" },
          { label: "Armazenamento", value: "SSD NVMe 512 GB" },
          { label: "Sistema", value: "Windows 11" },
        ],
      },
      {
        category: "Tela e corpo",
        items: [
          { label: "Tela", value: "14\" 2.8K, 120 Hz" },
          { label: "Peso", value: "1,3 kg" },
          { label: "Portas", value: "2x USB-C, 1x USB-A, HDMI" },
          { label: "Conectividade", value: "Wi-Fi 6 e Bluetooth 5.2" },
        ],
      },
    ],
  },
  highlights: {
    title: "Em números",
    subtitle: "O que faz diferença no uso do dia a dia.",
    items: [
      { value: "12 h", label: "Bateria", detail: "uso misto de navegação e vídeo" },
      { value: "1,3 kg", label: "Peso", detail: "cabe em qualquer mochila" },
      { value: "120 Hz", label: "Tela", detail: "rolagem e animações fluidas" },
      { value: "16 GB", label: "Memória", detail: "várias abas e apps abertos" },
    ],
  },
  differentials: {
    title: "Diferenciais",
    items: [
      {
        title: "Pronto para uso",
        description:
          "Configurado e testado, é só ligar e começar a trabalhar no mesmo dia.",
      },
      {
        title: "Leve de verdade",
        description:
          "Corpo de alumínio com 1,3 kg, pensado para quem carrega o notebook todos os dias.",
      },
      {
        title: "Tela que faz diferença",
        description:
          "Resolução 2.8K e 120 Hz deixam texto, foto e vídeo mais nítidos e fluidos.",
      },
      {
        title: "Atendimento direto",
        description:
          "Você fala com o vendedor pelo WhatsApp, sem formulário e sem intermediário.",
      },
    ],
  },
  price: {
    value: "R$ 4.999",
    note: "Valor de exemplo. Pagamento e entrega combinados pelo WhatsApp.",
  },
  cta: {
    title: "Ficou com alguma dúvida?",
    text: "Fale agora com o vendedor e receba fotos, vídeos e condições de pagamento.",
    buttonText: "Falar com o vendedor",
    whatsappMessage:
      "Olá! Vi a página do notebook 14\" e gostaria de mais informações.",
    demoNotice:
      "Versão de demonstração: o contato pelo WhatsApp está desativado nesta página.",
  },
  footer: {
    line: "Template de landing page de venda pelo WhatsApp",
    owner: "Francisco Aciole",
  },
};
