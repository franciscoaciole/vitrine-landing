// src/config/product.ts
//
// Este é o único arquivo que você precisa editar para vender outro produto.
// Troque os textos, as fotos e as listas abaixo. O número do WhatsApp não fica
// aqui: ele vem da variável de ambiente NEXT_PUBLIC_WHATSAPP_NUMBER.

// ---------- TIPOS ----------

export interface GalleryImage {
  src: string;
  alt: string;
  /** Crédito da foto (obrigatório se a foto não for sua). */
  credit?: { name: string; href: string };
  /** "portrait" para fotos em pé; ganha destaque no mosaico do desktop. */
  orientation?: "landscape" | "portrait";
}

export interface ShowcaseItem {
  /** Nome curto do botão de troca (ex.: "Bicicleta"). */
  label: string;
  /** Começo do título, em destaque (ex.: "Sua bicicleta"). */
  lead: string;
  /** Linha que apresenta o produto de exemplo. */
  example: string;
  /** Preço de exemplo mostrado embaixo da foto. */
  price: string;
  image: { src: string; alt: string; credit?: { name: string; href: string } };
  /**
   * Classes de enquadramento da foto (object-fit, posição, zoom e, para foto
   * com fundo claro ou cinza, uma máscara que apaga as bordas).
   */
  fit: string;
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
    /**
     * Produtos de exemplo que o visitante troca no topo, para ver que a página
     * serve para qualquer produto. O primeiro é o do resto da página.
     */
    showcase: ShowcaseItem[];
    /** Pontos curtos sobre o template, mostrados no topo. */
    perks: string[];
    /** Link do código do template (deixe vazio para esconder o botão). */
    repoUrl: string;
    /** Continuação do título, depois do nome do produto (ex.: "Seu notebook"). */
    headlineRest: string;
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
    title: "Vitrine | Template de landing page para vender pelo WhatsApp",
    description:
      "Vitrine é um template de landing page em Next.js para vender um produto pelo WhatsApp. Troque um arquivo de configuração e as fotos, e a página está pronta.",
    keywords: [
      "template landing page",
      "landing page whatsapp",
      "next.js template",
      "página de produto",
    ],
  },
  shortName: "Vitrine",
  hero: {
    showcase: [
      {
        label: "Notebook",
        lead: "Seu notebook",
        example: "Exemplo: Órbita Air 14, um notebook fictício",
        price: "R$ 4.999",
        image: {
          src: "https://images.unsplash.com/photo-1606568156390-8f4edb5ef31f",
          alt: "Notebook entreaberto com o teclado aceso, sobre fundo escuro",
          credit: { name: "Ján Vlačuha", href: "https://unsplash.com/photos/7cSLfi5mWOA" },
        },
        fit: "object-cover object-[50%_55%] scale-[1.35] md:scale-[1.15]",
      },
      {
        label: "Bicicleta",
        lead: "Sua bicicleta",
        example: "Exemplo: Trilho R1, uma bicicleta fictícia",
        price: "R$ 8.490",
        image: {
          src: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7",
          alt: "Bicicleta de estrada preta fosca, de lado, sobre fundo cinza escuro",
          credit: { name: "Mikkel Bech", href: "https://unsplash.com/photos/yjAFnkLtKY0" },
        },
        fit: "object-contain scale-[1.08] md:scale-100 [mask-image:radial-gradient(48%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)] md:[mask-image:radial-gradient(34%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)]",
      },
      {
        label: "Fone",
        lead: "Seu fone",
        example: "Exemplo: Eco 700, um fone fictício",
        price: "R$ 1.290",
        image: {
          src: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29",
          alt: "Fone de ouvido prateado sobre uma superfície preta",
          credit: { name: "Frank Septillion", href: "https://unsplash.com/photos/Qrspubmx6kE" },
        },
        fit: "object-contain scale-[1.12] md:scale-[1.02] [mask-image:radial-gradient(48%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)] md:[mask-image:radial-gradient(34%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)]",
      },
    ],
    perks: ["Next.js e Tailwind", "Botão de WhatsApp com mensagem pronta", "Tudo num arquivo de configuração"],
    repoUrl: "https://github.com/franciscoaciole/vitrine-landing",
    headlineRest: "numa página que vende pelo WhatsApp.",
    subheadline:
      "Vitrine é um template de landing page em Next.js. Troque um arquivo e as fotos, e a página está pronta para o seu produto. Logo abaixo, um exemplo completo.",
  },
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1776243365820-f64005e4a204",
      alt: "Notebook aberto sobre fundo escuro",
      credit: { name: "Jayasahan Hansana", href: "https://unsplash.com/photos/_0y9JEOz_rg" },
    },
    {
      src: "https://images.unsplash.com/photo-1531297484001-80022131f5a1",
      alt: "Notebook entreaberto com a tela acesa",
      orientation: "portrait",
      credit: { name: "Ales Nesetril", href: "https://unsplash.com/photos/Im7lZjxeLhg" },
    },
    {
      src: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2",
      alt: "Detalhe do teclado e do touchpad",
      credit: { name: "Andras Vas", href: "https://unsplash.com/photos/Bd7gNnWJBkU" },
    },
    {
      src: "https://images.unsplash.com/photo-1572509018340-1fc13b5df491",
      alt: "Notebook quase fechado, visto de lado",
      credit: { name: "Agung Raharja", href: "https://unsplash.com/photos/urbSCgUxfQ0" },
    },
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
      "Órbita Air 14",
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
    note: "Preço de exemplo. Nada é vendido nesta página.",
  },
  cta: {
    title: "Gostou? É só chamar.",
    text: "A conversa abre com a mensagem pronta. Você tira as dúvidas e combina pagamento e entrega direto com quem vende.",
    buttonText: "Falar com o vendedor",
    whatsappMessage:
      "Olá! Vi a página do Órbita Air 14 e gostaria de mais informações.",
    demoNotice:
      "Versão de demonstração: o contato pelo WhatsApp está desativado nesta página.",
  },
  footer: {
    line: "Vitrine é um template de portfólio. Marca, produto e preço são fictícios.",
    owner: "Francisco Aciole",
  },
};
