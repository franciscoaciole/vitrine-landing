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

export interface Step {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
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
  purchase: {
    title: string;
    accent: string;
    intro: string;
    steps: Step[];
    boxTitle: string;
    inTheBox: string[];
  };
  faq: {
    title: string;
    accent: string;
    items: FaqItem[];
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
    siteName: "Vitrine",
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
    badge: "Novo, lacrado e com nota fiscal",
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
        title: "Novo e com nota",
        description:
          "Lacrado, com nota fiscal e 12 meses de garantia do fabricante.",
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
  purchase: {
    title: "Comprar é",
    accent: "uma conversa.",
    intro: "Sem carrinho e sem cadastro. Você fala direto com quem vende e combina tudo pelo WhatsApp.",
    steps: [
      {
        title: "Chame no WhatsApp",
        description: "O botão abre a conversa com a mensagem já escrita. É só enviar.",
      },
      {
        title: "Tire as dúvidas",
        description: "Peça mais fotos, um vídeo do notebook ligado ou qualquer detalhe que faltar.",
      },
      {
        title: "Combine pagamento e entrega",
        description: "Pix, cartão ou dinheiro. Entrega combinada ou retirada em mãos.",
      },
    ],
    boxTitle: "Na caixa",
    inTheBox: [
      "Notebook 14\" Ultrafino",
      "Carregador USB-C de 65 W",
      "Cabo USB-C para USB-C",
      "Nota fiscal e manual",
    ],
  },
  faq: {
    title: "Dúvidas",
    accent: "frequentes.",
    items: [
      {
        question: "O notebook é novo?",
        answer: "Sim, novo e lacrado, com nota fiscal. Se preferir, a caixa é aberta na sua frente na entrega.",
      },
      {
        question: "Tem garantia?",
        answer: "Tem a garantia de 12 meses do fabricante, contada a partir da data da nota fiscal.",
      },
      {
        question: "Quais formas de pagamento?",
        answer: "Pix, cartão de crédito ou dinheiro. As condições são combinadas na conversa pelo WhatsApp.",
      },
      {
        question: "Faz entrega?",
        answer: "Sim. A entrega ou a retirada em mãos é combinada pelo WhatsApp, de acordo com a sua cidade.",
      },
      {
        question: "Serve para jogos?",
        answer: "Roda bem jogos leves e competitivos. Para jogos pesados em gráfico alto, não é a proposta dele.",
      },
    ],
  },
  price: {
    value: "R$ 4.999",
    note: "Valor de exemplo. Pagamento e entrega combinados pelo WhatsApp.",
  },
  cta: {
    title: "Gostou? É só chamar.",
    text: "A conversa abre com a mensagem pronta. Você tira as dúvidas e combina pagamento e entrega direto com quem vende.",
    buttonText: "Falar com o vendedor",
    whatsappMessage:
      "Olá! Vi a página do notebook 14\" e gostaria de mais informações.",
    demoNotice:
      "Versão de demonstração: o contato pelo WhatsApp está desativado nesta página.",
  },
  footer: {
    line: "Vitrine, template de landing page de venda pelo WhatsApp",
    owner: "Francisco Aciole",
  },
};
