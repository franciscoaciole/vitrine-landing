// src/config/product.ts
//
// Este é o único arquivo que você precisa editar para vender outro produto.
// Troque os textos, as fotos e as listas abaixo. O número do WhatsApp não fica
// aqui: ele vem da variável de ambiente NEXT_PUBLIC_WHATSAPP_NUMBER.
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
  catalog: CatalogItem[];
}

// ---------- NÚMERO DO WHATSAPP ----------

export const whatsappNumber = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""
).replace(/\D/g, "");

// ---------- PASSOS E DÚVIDAS QUE VALEM PARA TODOS ----------

const stepChat: Step = {
  title: "Chame no WhatsApp",
  description: "O botão abre a conversa com a mensagem já escrita. É só enviar.",
};

const stepDeal: Step = {
  title: "Combine pagamento e entrega",
  description: "Pix, cartão ou dinheiro. Entrega combinada ou retirada em mãos.",
};

const faqPayment: FaqItem = {
  question: "Quais formas de pagamento?",
  answer: "Pix, cartão de crédito ou dinheiro. As condições são combinadas na conversa pelo WhatsApp.",
};

const faqDelivery: FaqItem = {
  question: "Faz entrega?",
  answer: "Sim. A entrega ou a retirada em mãos é combinada pelo WhatsApp, de acordo com a sua cidade.",
};

const directContact: Differential = {
  title: "Atendimento direto",
  description: "Você fala com o vendedor pelo WhatsApp, sem formulário e sem intermediário.",
};

// ---------- DADOS DO SITE (exemplo) ----------

export const site: SiteConfig = {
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
    perks: ["Next.js e Tailwind", "Botão de WhatsApp com mensagem pronta", "Tudo num arquivo de configuração"],
    repoUrl: "https://github.com/franciscoaciole/vitrine-landing",
    headlineRest: "numa página que vende pelo WhatsApp.",
    subheadline:
      "Vitrine é um template de landing page em Next.js. Troque um arquivo e as fotos, e a página está pronta para o seu produto. Escolha um exemplo e role.",
  },
  highlights: { subtitle: "O que faz diferença no uso do dia a dia." },
  purchase: {
    title: "Comprar é",
    accent: "uma conversa.",
    intro: "Sem carrinho e sem cadastro. Você fala direto com quem vende e combina tudo pelo WhatsApp.",
    boxTitle: "Na caixa",
  },
  faq: { title: "Dúvidas", accent: "frequentes." },
  priceNote: "Preço de exemplo. Nada é vendido nesta página.",
  cta: {
    title: "Gostou? É só chamar.",
    text: "A conversa abre com a mensagem pronta. Você tira as dúvidas e combina pagamento e entrega direto com quem vende.",
    buttonText: "Falar com o vendedor",
    demoNotice:
      "Versão de demonstração: o contato pelo WhatsApp está desativado nesta página.",
  },
  footer: {
    line: "Vitrine é um template de portfólio. Marca, produto e preço são fictícios.",
    owner: "Francisco Aciole",
  },
  catalog: [
    // ---------- Notebook ----------
    {
      label: "Notebook",
      lead: "Seu notebook",
      example: "Exemplo: Órbita Air 14, um notebook fictício",
      image: {
        src: "https://images.unsplash.com/photo-1606568156390-8f4edb5ef31f",
        alt: "Notebook entreaberto com o teclado aceso, sobre fundo escuro",
        credit: { name: "Ján Vlačuha", href: "https://unsplash.com/photos/7cSLfi5mWOA" },
      },
      fit: "object-cover object-[50%_55%] scale-[1.35] md:scale-[1.15]",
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
      specs: [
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
      highlights: [
        { value: "12 h", label: "Bateria", detail: "uso misto de navegação e vídeo" },
        { value: "1,3 kg", label: "Peso", detail: "cabe em qualquer mochila" },
        { value: "120 Hz", label: "Tela", detail: "rolagem e animações fluidas" },
        { value: "16 GB", label: "Memória", detail: "várias abas e apps abertos" },
      ],
      differentials: [
        { title: "Novo e com nota", description: "Lacrado, com nota fiscal e 12 meses de garantia do fabricante." },
        { title: "Leve de verdade", description: "Corpo de alumínio com 1,3 kg, pensado para quem carrega o notebook todos os dias." },
        { title: "Tela que faz diferença", description: "Resolução 2.8K e 120 Hz deixam texto, foto e vídeo mais nítidos e fluidos." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Tire as dúvidas", description: "Peça mais fotos, um vídeo do notebook ligado ou qualquer detalhe que faltar." },
        stepDeal,
      ],
      inTheBox: ["Órbita Air 14", "Carregador USB-C de 65 W", "Cabo USB-C para USB-C", "Nota fiscal e manual"],
      faq: [
        { question: "O notebook é novo?", answer: "Sim, novo e lacrado, com nota fiscal. Se preferir, a caixa é aberta na sua frente na entrega." },
        { question: "Tem garantia?", answer: "Tem a garantia de 12 meses do fabricante, contada a partir da data da nota fiscal." },
        faqPayment,
        faqDelivery,
        { question: "Serve para jogos?", answer: "Roda bem jogos leves e competitivos. Para jogos pesados em gráfico alto, não é a proposta dele." },
      ],
      price: "R$ 4.999",
      whatsappMessage: "Olá! Vi a página do Órbita Air 14 e gostaria de mais informações.",
    },

    // ---------- Bicicleta ----------
    {
      label: "Bicicleta",
      lead: "Sua bicicleta",
      example: "Exemplo: Trilho R1, uma bicicleta fictícia",
      image: {
        src: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7",
        alt: "Bicicleta de estrada preta fosca, de lado, sobre fundo cinza escuro",
        credit: { name: "Mikkel Bech", href: "https://unsplash.com/photos/yjAFnkLtKY0" },
      },
      fit: "object-contain scale-[1.08] md:scale-100 [mask-image:radial-gradient(48%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)] md:[mask-image:radial-gradient(34%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)]",
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7",
          alt: "Bicicleta inteira, de lado",
          credit: { name: "Mikkel Bech", href: "https://unsplash.com/photos/yjAFnkLtKY0" },
        },
        {
          src: "https://images.unsplash.com/photo-1530143584546-02191bc84eb5",
          alt: "Guidão com fita cinza, visto de frente",
          credit: { name: "Alessio Soggetti", href: "https://unsplash.com/photos/JQGGf6OuIdQ" },
        },
        {
          src: "https://images.unsplash.com/photo-1517263975512-e1e9172f466b",
          alt: "Detalhe da corrente e do cassete traseiro",
          credit: { name: "Fidel Fernando", href: "https://unsplash.com/photos/ppe3kHC1RsE" },
        },
      ],
      specs: [
        {
          category: "Quadro e peso",
          items: [
            { label: "Quadro", value: "Carbono" },
            { label: "Garfo", value: "Carbono" },
            { label: "Peso", value: "7,8 kg" },
            { label: "Tamanhos", value: "52, 54 e 56" },
          ],
        },
        {
          category: "Transmissão e rodas",
          items: [
            { label: "Câmbio", value: "2x11 velocidades" },
            { label: "Freios", value: "Disco hidráulico" },
            { label: "Rodas", value: "Perfil de 50 mm" },
            { label: "Pneus", value: "700x28c" },
          ],
        },
      ],
      highlights: [
        { value: "7,8 kg", label: "Peso", detail: "leve para subir e para carregar" },
        { value: "22", label: "Marchas", detail: "para a subida e para a reta" },
        { value: "50 mm", label: "Rodas", detail: "perfil que corta o vento" },
        { value: "Disco", label: "Freio", detail: "freia bem até na chuva" },
      ],
      differentials: [
        { title: "Nova e com nota", description: "Montada, revisada, com nota fiscal e 12 meses de garantia no quadro." },
        { title: "Carbono de ponta a ponta", description: "Quadro e garfo de carbono deixam a bicicleta leve e firme nas curvas." },
        { title: "Freio que dá confiança", description: "Disco hidráulico freia igual no seco e no molhado, com pouca força na mão." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Tire as dúvidas", description: "Peça mais fotos, as medidas do quadro ou ajuda para escolher o tamanho." },
        stepDeal,
      ],
      inTheBox: ["Trilho R1 montada", "Kit básico de ferramentas", "Refletores dianteiro e traseiro", "Nota fiscal e manual"],
      faq: [
        { question: "A bicicleta é nova?", answer: "Sim, nova, montada e revisada antes da entrega, com nota fiscal." },
        { question: "Qual tamanho escolher?", answer: "Depende da sua altura. Mande sua altura pelo WhatsApp e o vendedor indica entre 52, 54 e 56." },
        { question: "Tem garantia?", answer: "Tem 12 meses de garantia no quadro, contados a partir da data da nota fiscal." },
        faqPayment,
        faqDelivery,
      ],
      price: "R$ 8.490",
      whatsappMessage: "Olá! Vi a página da Trilho R1 e gostaria de mais informações.",
    },

    // ---------- Fone ----------
    {
      label: "Fone",
      lead: "Seu fone",
      example: "Exemplo: Eco 700, um fone fictício",
      image: {
        src: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29",
        alt: "Fone de ouvido prateado sobre uma superfície preta",
        credit: { name: "Frank Septillion", href: "https://unsplash.com/photos/Qrspubmx6kE" },
      },
      fit: "object-contain scale-[1.12] md:scale-[1.02] [mask-image:radial-gradient(48%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)] md:[mask-image:radial-gradient(34%_52%_at_50%_50%,var(--foreground)_70%,transparent_100%)]",
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29",
          alt: "Fone prateado visto de cima",
          credit: { name: "Frank Septillion", href: "https://unsplash.com/photos/Qrspubmx6kE" },
        },
        {
          src: "https://images.unsplash.com/photo-1585298723682-7115561c51b7",
          alt: "Fone preto de frente, em preto e branco",
          orientation: "portrait",
          credit: { name: "Sebastian Banasiewcz", href: "https://unsplash.com/photos/oXXc-s5nNy8" },
        },
        {
          src: "https://images.unsplash.com/photo-1599669454699-248893623440",
          alt: "Fone preto sem fio sobre fundo escuro",
          credit: { name: "Jason Leung", href: "https://unsplash.com/photos/xR4JHzr69Og" },
        },
      ],
      specs: [
        {
          category: "Som",
          items: [
            { label: "Alto-falantes", value: "40 mm" },
            { label: "Cancelamento de ruído", value: "Ativo" },
            { label: "Frequência", value: "20 Hz a 20 kHz" },
            { label: "Microfones", value: "4, para chamadas" },
          ],
        },
        {
          category: "Bateria e conexão",
          items: [
            { label: "Bateria", value: "Até 30 h" },
            { label: "Carga rápida", value: "10 min para 3 h de uso" },
            { label: "Conexão", value: "Bluetooth 5.3 e cabo P2" },
            { label: "Peso", value: "250 g" },
          ],
        },
      ],
      highlights: [
        { value: "30 h", label: "Bateria", detail: "uma semana de uso sem carregar" },
        { value: "250 g", label: "Peso", detail: "confortável por horas" },
        { value: "10 min", label: "Carga", detail: "rendem 3 horas de música" },
        { value: "4", label: "Microfones", detail: "voz limpa nas chamadas" },
      ],
      differentials: [
        { title: "Novo e com nota", description: "Lacrado, com nota fiscal e 12 meses de garantia do fabricante." },
        { title: "Silêncio quando precisa", description: "O cancelamento de ruído tira o barulho do ônibus, do avião e do escritório." },
        { title: "Bateria para a semana", description: "Até 30 horas de música, e 10 minutos na tomada rendem mais 3." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Tire as dúvidas", description: "Peça mais fotos, um vídeo do fone ou qualquer detalhe que faltar." },
        stepDeal,
      ],
      inTheBox: ["Eco 700", "Estojo rígido", "Cabo USB-C", "Cabo P2 de 1,2 m", "Nota fiscal e manual"],
      faq: [
        { question: "O fone é novo?", answer: "Sim, novo e lacrado, com nota fiscal." },
        { question: "Funciona com qualquer celular?", answer: "Sim. Conecta por Bluetooth em Android, iPhone e computador, e também pelo cabo P2." },
        { question: "Tem garantia?", answer: "Tem a garantia de 12 meses do fabricante, contada a partir da data da nota fiscal." },
        faqPayment,
        faqDelivery,
      ],
      price: "R$ 1.290",
      whatsappMessage: "Olá! Vi a página do Eco 700 e gostaria de mais informações.",
    },
  ],
};
