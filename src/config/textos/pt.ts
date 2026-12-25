// src/config/textos/pt.ts
//
// Português do Brasil: o idioma base. en.ts e es.ts seguem a mesma ordem.

import type { Differential, FaqItem, SiteConfig, Step } from "@/config/product";
import { comFotos, fotos } from "@/config/fotos";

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

export const pt: SiteConfig = {
  seo: {
    siteName: "Vitrine",
    title: "Vitrine | Template de landing page para vender pelo WhatsApp",
    description:
      "Vitrine é um template de landing page em Next.js para vender um produto pelo WhatsApp. Troque um arquivo de configuração e as fotos, e a página está pronta.",
    keywords: ["template landing page", "landing page whatsapp", "next.js template", "página de produto"],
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
    demoNotice: "Versão de demonstração: o contato pelo WhatsApp está desativado nesta página.",
  },
  footer: {
    line: "Vitrine é um template de portfólio. Marca, produto e preço são fictícios.",
    owner: "Francisco Aciole",
  },
  ui: {
    nav: {
      aria: "Navegação principal",
      gallery: "Galeria",
      specs: "Ficha técnica",
      howToBuy: "Como comprar",
      faq: "Dúvidas",
      cta: "Falar no WhatsApp",
    },
    language: { label: "Idioma" },
    social: { linkedin: "LinkedIn de Francisco Aciole", github: "GitHub de Francisco Aciole" },
    hero: {
      switchAria: "Produto de exemplo",
      examplePrice: "preço de exemplo",
      seeExample: "Ver o exemplo",
      code: "Código no GitHub",
    },
    gallery: {
      title: "Veja de perto,",
      accent: "sem filtro.",
      intro: "Fotos reais do produto, do jeito que ele vai chegar até você.",
      stripAria: "Fotos do produto",
      prev: "Foto anterior",
      next: "Próxima foto",
      pause: "Pausar a troca de fotos",
      play: "Retomar a troca de fotos",
      creditsPrefix: "Fotos:",
      creditsSuffix: "no Unsplash.",
    },
    specs: { title: "Tudo o que importa,", accent: "em detalhe.", intro: "Configuração completa, sem letra miúda." },
    differentials: { title: "Quatro motivos", accent: "para levar." },
    faqIntro: "Se a sua não estiver aqui, é só perguntar no WhatsApp.",
    notFound: {
      pageTitle: "Página não encontrada | Vitrine",
      title: "Esta vitrine está",
      accent: "apagada.",
      text: "A página que você procurou não existe ou mudou de endereço. Mova a luz e veja o que ainda está exposto.",
      button: "Voltar para a Vitrine",
      photoBy: "Foto de",
    },
    ctaPerks: ["Resposta pelo WhatsApp", "Sem cadastro", "Pagamento combinado direto"],
    whatsappAria: "no WhatsApp",
  },
  catalog: [
    // ---------- Notebook ----------
    {
      label: "Notebook",
      lead: "Seu notebook",
      example: "Exemplo: Órbita Air 14, um notebook fictício",
      ...comFotos(fotos.notebook, "Notebook entreaberto com o teclado aceso, sobre fundo escuro", [
        "Notebook aberto sobre fundo escuro",
        "Notebook entreaberto com a tela acesa",
        "Detalhe do teclado e do touchpad",
        "Notebook quase fechado, visto de lado",
      ]),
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
      ...comFotos(fotos.bicicleta, "Bicicleta de estrada preta fosca, de lado, sobre fundo cinza escuro", [
        "Bicicleta inteira, de lado",
        "Guidão com fita cinza, visto de frente",
        "Detalhe da corrente e do cassete traseiro",
      ]),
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
      ...comFotos(fotos.fone, "Fone de ouvido prateado sobre uma superfície preta", [
        "Fone prateado visto de cima",
        "Fone preto de frente, em preto e branco",
        "Fone preto sem fio sobre fundo escuro",
      ]),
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
