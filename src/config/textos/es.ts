// src/config/textos/es.ts — Español. Mismo orden que pt.ts.

import type { Differential, FaqItem, SiteConfig, Step } from "@/config/product";
import { comFotos, fotos } from "@/config/fotos";

const stepChat: Step = {
  title: "Escribe por WhatsApp",
  description: "El botón abre la conversación con el mensaje ya escrito. Solo tienes que enviarlo.",
};

const stepDeal: Step = {
  title: "Acuerda el pago y la entrega",
  description: "Pix, tarjeta o efectivo. Envío a convenir o retiro en persona.",
};

const faqPayment: FaqItem = {
  question: "¿Qué formas de pago aceptan?",
  answer: "Pix, tarjeta de crédito o efectivo. Las condiciones se acuerdan en la conversación por WhatsApp.",
};

const faqDelivery: FaqItem = {
  question: "¿Hacen envíos?",
  answer: "Sí. El envío o el retiro en persona se acuerda por WhatsApp, según tu ciudad.",
};

const directContact: Differential = {
  title: "Trato directo",
  description: "Hablas con el vendedor por WhatsApp, sin formularios y sin intermediarios.",
};

export const es: SiteConfig = {
  seo: {
    siteName: "Vitrine",
    title: "Vitrine | Plantilla de landing page para vender por WhatsApp",
    description:
      "Vitrine es una plantilla de landing page en Next.js para vender un producto por WhatsApp. Cambia un archivo de configuración y las fotos, y la página está lista.",
    keywords: ["plantilla landing page", "landing page whatsapp", "plantilla next.js", "página de producto"],
  },
  shortName: "Vitrine",
  hero: {
    perks: ["Next.js y Tailwind", "Botón de WhatsApp con mensaje listo", "Todo en un archivo de configuración"],
    repoUrl: "https://github.com/franciscoaciole/vitrine-landing",
    headlineRest: "en una página que vende por WhatsApp.",
    subheadline:
      "Vitrine es una plantilla de landing page en Next.js. Cambia un archivo y las fotos, y la página está lista para tu producto. Elige un ejemplo y desliza hacia abajo.",
  },
  highlights: { subtitle: "Lo que marca la diferencia en el día a día." },
  purchase: {
    title: "Comprar es",
    accent: "una conversación.",
    intro: "Sin carrito y sin registro. Hablas directamente con quien vende y acuerdas todo por WhatsApp.",
    boxTitle: "En la caja",
  },
  faq: { title: "Preguntas", accent: "frecuentes." },
  priceNote: "Precio de ejemplo. En esta página no se vende nada.",
  cta: {
    title: "¿Te gustó? Escríbenos.",
    text: "La conversación se abre con el mensaje listo. Resuelves tus dudas y acuerdas el pago y la entrega directamente con quien vende.",
    buttonText: "Hablar con el vendedor",
    demoNotice: "Versión de demostración: el contacto por WhatsApp está desactivado en esta página.",
  },
  footer: {
    line: "Vitrine es una plantilla de portafolio. La marca, el producto y el precio son ficticios.",
    owner: "Francisco Aciole",
  },
  ui: {
    nav: {
      aria: "Navegación principal",
      gallery: "Galería",
      specs: "Ficha técnica",
      howToBuy: "Cómo comprar",
      faq: "Preguntas",
      cta: "Hablar por WhatsApp",
    },
    language: { label: "Idioma" },
    social: { linkedin: "LinkedIn de Francisco Aciole", github: "GitHub de Francisco Aciole" },
    hero: {
      switchAria: "Producto de ejemplo",
      examplePrice: "precio de ejemplo",
      seeExample: "Ver el ejemplo",
      code: "Código en GitHub",
    },
    gallery: {
      title: "Míralo de cerca,",
      accent: "sin filtros.",
      intro: "Fotos reales del producto, tal como te va a llegar.",
      stripAria: "Fotos del producto",
      prev: "Foto anterior",
      next: "Foto siguiente",
      pause: "Pausar el cambio de fotos",
      play: "Reanudar el cambio de fotos",
      creditsPrefix: "Fotos:",
      creditsSuffix: "en Unsplash.",
    },
    specs: { title: "Todo lo que importa,", accent: "en detalle.", intro: "Ficha completa, sin letra pequeña." },
    differentials: { title: "Cuatro motivos", accent: "para comprar." },
    faqIntro: "Si la tuya no está aquí, pregunta por WhatsApp.",
    notFound: {
      pageTitle: "Página no encontrada | Vitrine",
      title: "Esta vitrina está",
      accent: "apagada.",
      text: "La página que buscabas no existe o cambió de dirección. Mueve la luz y mira lo que sigue en exhibición.",
      button: "Volver a Vitrine",
      photoBy: "Foto de",
    },
    ctaPerks: ["Respuesta por WhatsApp", "Sin registro", "Pago acordado directamente"],
    whatsappAria: "por WhatsApp",
  },
  catalog: [
    // ---------- Portátil ----------
    {
      label: "Portátil",
      lead: "Tu portátil",
      example: "Ejemplo: Órbita Air 14, un portátil ficticio",
      ...comFotos(fotos.notebook, "Portátil entreabierto con el teclado encendido, sobre fondo oscuro", [
        "Portátil abierto sobre fondo oscuro",
        "Portátil entreabierto con la pantalla encendida",
        "Detalle del teclado y del panel táctil",
        "Portátil casi cerrado, visto de lado",
      ]),
      specs: [
        {
          category: "Rendimiento",
          items: [
            { label: "Procesador", value: "8 núcleos" },
            { label: "Memoria RAM", value: "16 GB" },
            { label: "Almacenamiento", value: "SSD NVMe de 512 GB" },
            { label: "Sistema", value: "Windows 11" },
          ],
        },
        {
          category: "Pantalla y cuerpo",
          items: [
            { label: "Pantalla", value: "14\" 2.8K, 120 Hz" },
            { label: "Peso", value: "1,3 kg" },
            { label: "Puertos", value: "2x USB-C, 1x USB-A, HDMI" },
            { label: "Conectividad", value: "Wi-Fi 6 y Bluetooth 5.2" },
          ],
        },
      ],
      highlights: [
        { value: "12 h", label: "Batería", detail: "uso mixto de navegación y video" },
        { value: "1,3 kg", label: "Peso", detail: "cabe en cualquier mochila" },
        { value: "120 Hz", label: "Pantalla", detail: "desplazamiento y animaciones fluidos" },
        { value: "16 GB", label: "Memoria", detail: "muchas pestañas y apps abiertas" },
      ],
      differentials: [
        { title: "Nuevo y con factura", description: "Sellado, con factura y 12 meses de garantía del fabricante." },
        { title: "Liviano de verdad", description: "Cuerpo de aluminio de 1,3 kg, pensado para llevarlo todos los días." },
        { title: "Una pantalla que se nota", description: "La resolución 2.8K y los 120 Hz hacen que el texto, las fotos y el video se vean más nítidos y fluidos." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Resuelve tus dudas", description: "Pide más fotos, un video del portátil encendido o cualquier detalle que falte." },
        stepDeal,
      ],
      inTheBox: ["Órbita Air 14", "Cargador USB-C de 65 W", "Cable USB-C a USB-C", "Factura y manual"],
      faq: [
        { question: "¿El portátil es nuevo?", answer: "Sí, nuevo y sellado, con factura. Si lo prefieres, la caja se abre frente a ti al momento de la entrega." },
        { question: "¿Tiene garantía?", answer: "Tiene la garantía de 12 meses del fabricante, desde la fecha de la factura." },
        faqPayment,
        faqDelivery,
        { question: "¿Sirve para juegos?", answer: "Ejecuta bien juegos livianos y competitivos. Los juegos exigentes con gráficos altos no son lo suyo." },
      ],
      price: "R$ 4.999",
      whatsappMessage: "¡Hola! Vi la página del Órbita Air 14 y me gustaría recibir más información.",
    },

    // ---------- Bicicleta ----------
    {
      label: "Bicicleta",
      lead: "Tu bicicleta",
      example: "Ejemplo: Trilho R1, una bicicleta ficticia",
      ...comFotos(fotos.bicicleta, "Bicicleta de ruta negra mate, de lado, sobre fondo gris oscuro", [
        "La bicicleta entera, de lado",
        "Manubrio con cinta gris, visto de frente",
        "Detalle de la cadena y del cassette trasero",
      ]),
      specs: [
        {
          category: "Cuadro y peso",
          items: [
            { label: "Cuadro", value: "Carbono" },
            { label: "Horquilla", value: "Carbono" },
            { label: "Peso", value: "7,8 kg" },
            { label: "Tallas", value: "52, 54 y 56" },
          ],
        },
        {
          category: "Transmisión y ruedas",
          items: [
            { label: "Cambios", value: "2x11 velocidades" },
            { label: "Frenos", value: "Disco hidráulico" },
            { label: "Ruedas", value: "Perfil de 50 mm" },
            { label: "Neumáticos", value: "700x28c" },
          ],
        },
      ],
      highlights: [
        { value: "7,8 kg", label: "Peso", detail: "liviana para subir y para cargar" },
        { value: "22", label: "Velocidades", detail: "para la subida y para el llano" },
        { value: "50 mm", label: "Ruedas", detail: "un perfil que corta el viento" },
        { value: "Disco", label: "Freno", detail: "frena bien incluso con lluvia" },
      ],
      differentials: [
        { title: "Nueva y con factura", description: "Armada y revisada, con factura y 12 meses de garantía en el cuadro." },
        { title: "Carbono de punta a punta", description: "Cuadro y horquilla de carbono la hacen liviana y firme en las curvas." },
        { title: "Frenos que dan confianza", description: "El disco hidráulico frena igual en seco y en mojado, con poca fuerza en la mano." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Resuelve tus dudas", description: "Pide más fotos, las medidas del cuadro o ayuda para elegir la talla." },
        stepDeal,
      ],
      inTheBox: ["Trilho R1 armada", "Kit básico de herramientas", "Reflectores delantero y trasero", "Factura y manual"],
      faq: [
        { question: "¿La bicicleta es nueva?", answer: "Sí, nueva, armada y revisada antes de la entrega, con factura." },
        { question: "¿Qué talla elijo?", answer: "Depende de tu altura. Envíala por WhatsApp y el vendedor te recomienda la 52, la 54 o la 56." },
        { question: "¿Tiene garantía?", answer: "Tiene 12 meses de garantía en el cuadro, desde la fecha de la factura." },
        faqPayment,
        faqDelivery,
      ],
      price: "R$ 8.490",
      whatsappMessage: "¡Hola! Vi la página de la Trilho R1 y me gustaría recibir más información.",
    },

    // ---------- Auriculares ----------
    {
      label: "Auriculares",
      lead: "Tus auriculares",
      example: "Ejemplo: Eco 700, unos auriculares ficticios",
      ...comFotos(fotos.fone, "Auriculares plateados sobre una superficie negra", [
        "Auriculares plateados vistos desde arriba",
        "Auriculares negros de frente, en blanco y negro",
        "Auriculares inalámbricos negros sobre fondo oscuro",
      ]),
      specs: [
        {
          category: "Sonido",
          items: [
            { label: "Altavoces", value: "40 mm" },
            { label: "Cancelación de ruido", value: "Activa" },
            { label: "Frecuencia", value: "20 Hz a 20 kHz" },
            { label: "Micrófonos", value: "4, para llamadas" },
          ],
        },
        {
          category: "Batería y conexión",
          items: [
            { label: "Batería", value: "Hasta 30 h" },
            { label: "Carga rápida", value: "10 min para 3 h de uso" },
            { label: "Conexión", value: "Bluetooth 5.3 y cable de 3,5 mm" },
            { label: "Peso", value: "250 g" },
          ],
        },
      ],
      highlights: [
        { value: "30 h", label: "Batería", detail: "una semana de uso sin cargar" },
        { value: "250 g", label: "Peso", detail: "cómodos durante horas" },
        { value: "10 min", label: "Carga", detail: "dan 3 horas de música" },
        { value: "4", label: "Micrófonos", detail: "voz clara en las llamadas" },
      ],
      differentials: [
        { title: "Nuevos y con factura", description: "Sellados, con factura y 12 meses de garantía del fabricante." },
        { title: "Silencio cuando lo necesitas", description: "La cancelación de ruido reduce el sonido del bus, del avión y de la oficina." },
        { title: "Batería para la semana", description: "Hasta 30 horas de música, y 10 minutos de carga dan 3 más." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Resuelve tus dudas", description: "Pide más fotos, un video de los auriculares o cualquier detalle que falte." },
        stepDeal,
      ],
      inTheBox: ["Eco 700", "Estuche rígido", "Cable USB-C", "Cable de 3,5 mm de 1,2 m", "Factura y manual"],
      faq: [
        { question: "¿Los auriculares son nuevos?", answer: "Sí, nuevos y sellados, con factura." },
        { question: "¿Funcionan con cualquier celular?", answer: "Sí. Se conectan por Bluetooth a Android, iPhone y computadoras, y también por el cable de 3,5 mm." },
        { question: "¿Tienen garantía?", answer: "Tienen la garantía de 12 meses del fabricante, desde la fecha de la factura." },
        faqPayment,
        faqDelivery,
      ],
      price: "R$ 1.290",
      whatsappMessage: "¡Hola! Vi la página de los Eco 700 y me gustaría recibir más información.",
    },
  ],
};
