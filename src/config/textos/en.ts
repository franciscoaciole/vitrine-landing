// src/config/textos/en.ts — English. Same order as pt.ts.

import type { Differential, FaqItem, SiteConfig, Step } from "@/config/product";
import { comFotos, fotos } from "@/config/fotos";

const stepChat: Step = {
  title: "Send a WhatsApp message",
  description: "The button opens the chat with the message already written. Just hit send.",
};

const stepDeal: Step = {
  title: "Agree on payment and delivery",
  description: "Pix, card or cash. Delivery or in-person pickup, whichever suits you.",
};

const faqPayment: FaqItem = {
  question: "How can I pay?",
  answer: "Pix, credit card or cash. The terms are agreed in the WhatsApp chat.",
};

const faqDelivery: FaqItem = {
  question: "Do you deliver?",
  answer: "Yes. Delivery or in-person pickup is arranged on WhatsApp, depending on your city.",
};

const directContact: Differential = {
  title: "Talk straight to the seller",
  description: "You chat with the seller on WhatsApp, with no forms and no middleman.",
};

export const en: SiteConfig = {
  seo: {
    siteName: "Vitrine",
    title: "Vitrine | Landing page template that sells on WhatsApp",
    description:
      "Vitrine is a Next.js landing page template for selling a product on WhatsApp. Swap one config file and the photos, and the page is ready.",
    keywords: ["landing page template", "whatsapp landing page", "next.js template", "product page"],
  },
  shortName: "Vitrine",
  hero: {
    perks: ["Next.js and Tailwind", "WhatsApp button with a ready-made message", "Everything in one config file"],
    repoUrl: "https://github.com/franciscoaciole/vitrine-landing",
    headlineRest: "on a page that sells on WhatsApp.",
    subheadline:
      "Vitrine is a Next.js landing page template. Swap one file and the photos, and the page is ready for your product. Pick an example and scroll.",
  },
  highlights: { subtitle: "What makes a difference every day." },
  purchase: {
    title: "Buying is",
    accent: "a conversation.",
    intro: "No cart and no sign-up. You talk straight to the seller and settle everything on WhatsApp.",
    boxTitle: "In the box",
  },
  faq: { title: "Frequently", accent: "asked questions." },
  priceNote: "Example price. Nothing is sold on this page.",
  cta: {
    title: "Like it? Just say hi.",
    text: "The chat opens with the message already written. Ask your questions and agree on payment and delivery directly with the seller.",
    buttonText: "Talk to the seller",
    demoNotice: "Demo version: WhatsApp contact is turned off on this page.",
  },
  footer: {
    line: "Vitrine is a portfolio template. Brand, product and price are fictional.",
    owner: "Francisco Aciole",
  },
  ui: {
    nav: {
      aria: "Main navigation",
      gallery: "Gallery",
      specs: "Specs",
      howToBuy: "How to buy",
      faq: "FAQ",
      cta: "Chat on WhatsApp",
    },
    language: { label: "Language" },
    social: { linkedin: "Francisco Aciole on LinkedIn", github: "Francisco Aciole on GitHub" },
    hero: {
      switchAria: "Example product",
      examplePrice: "example price",
      seeExample: "See the example",
      code: "Code on GitHub",
    },
    gallery: {
      title: "Take a close look,",
      accent: "no filters.",
      intro: "Real photos of the product, just as you'll receive it.",
      stripAria: "Product photos",
      prev: "Previous photo",
      next: "Next photo",
      pause: "Pause the slideshow",
      play: "Resume the slideshow",
      creditsPrefix: "Photos:",
      creditsSuffix: "on Unsplash.",
    },
    specs: { title: "Everything that matters,", accent: "in detail.", intro: "Full specs, no fine print." },
    differentials: { title: "Four reasons", accent: "to buy." },
    faqIntro: "If yours isn't here, just ask on WhatsApp.",
    notFound: {
      pageTitle: "Page not found | Vitrine",
      title: "The lights are off",
      accent: "in this window.",
      text: "The page you were looking for does not exist or has moved. Move the light to see what is still on display.",
      button: "Back to Vitrine",
      photoBy: "Photo by",
    },
    ctaPerks: ["Replies on WhatsApp", "No sign-up", "Payment agreed directly"],
    whatsappAria: "on WhatsApp",
  },
  catalog: [
    // ---------- Laptop ----------
    {
      label: "Laptop",
      lead: "Your laptop",
      example: "Example: Órbita Air 14, a fictional laptop",
      ...comFotos(fotos.notebook, "Half-open laptop with a lit keyboard on a dark background", [
        "Open laptop on a dark background",
        "Half-open laptop with the screen on",
        "Close-up of the keyboard and trackpad",
        "Nearly closed laptop seen from the side",
      ]),
      specs: [
        {
          category: "Performance",
          items: [
            { label: "Processor", value: "8 cores" },
            { label: "Memory", value: "16 GB" },
            { label: "Storage", value: "512 GB NVMe SSD" },
            { label: "Operating system", value: "Windows 11" },
          ],
        },
        {
          category: "Screen and body",
          items: [
            { label: "Screen", value: "14\" 2.8K, 120 Hz" },
            { label: "Weight", value: "1.3 kg" },
            { label: "Ports", value: "2x USB-C, 1x USB-A, HDMI" },
            { label: "Wireless", value: "Wi-Fi 6 and Bluetooth 5.2" },
          ],
        },
      ],
      highlights: [
        { value: "12 h", label: "Battery", detail: "mixed browsing and video" },
        { value: "1.3 kg", label: "Weight", detail: "fits in any backpack" },
        { value: "120 Hz", label: "Screen", detail: "smooth scrolling and motion" },
        { value: "16 GB", label: "Memory", detail: "plenty of tabs and apps open" },
      ],
      differentials: [
        { title: "New, with an invoice", description: "Sealed, with an invoice and a 12-month manufacturer's warranty." },
        { title: "Truly light", description: "A 1.3 kg aluminum body, made to be carried every day." },
        { title: "A screen that stands out", description: "2.8K resolution at 120 Hz makes text, photos and video sharper and smoother." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Ask your questions", description: "Ask for more photos, a video of the laptop running or any other details you need." },
        stepDeal,
      ],
      inTheBox: ["Órbita Air 14", "65 W USB-C charger", "USB-C to USB-C cable", "Invoice and manual"],
      faq: [
        { question: "Is the laptop new?", answer: "Yes, brand new and sealed, with an invoice. If you like, the box is opened in front of you on delivery." },
        { question: "Is there a warranty?", answer: "Yes, a 12-month manufacturer's warranty from the invoice date." },
        faqPayment,
        faqDelivery,
        { question: "Is it good for gaming?", answer: "It runs light and competitive games well. Demanding games on high settings aren't what it's made for." },
      ],
      price: "R$ 4,999",
      whatsappMessage: "Hi! I saw the Órbita Air 14 page and would like more information.",
    },

    // ---------- Bike ----------
    {
      label: "Bike",
      lead: "Your bike",
      example: "Example: Trilho R1, a fictional bike",
      ...comFotos(fotos.bicicleta, "Matte black road bike, side view, on a dark gray background", [
        "The whole bike, side view",
        "Handlebar with gray tape, front view",
        "Close-up of the chain and rear cassette",
      ]),
      specs: [
        {
          category: "Frame and weight",
          items: [
            { label: "Frame", value: "Carbon" },
            { label: "Fork", value: "Carbon" },
            { label: "Weight", value: "7.8 kg" },
            { label: "Sizes", value: "52, 54 and 56" },
          ],
        },
        {
          category: "Drivetrain and wheels",
          items: [
            { label: "Gears", value: "2x11-speed" },
            { label: "Brakes", value: "Hydraulic disc" },
            { label: "Wheels", value: "50 mm profile" },
            { label: "Tires", value: "700x28c" },
          ],
        },
      ],
      highlights: [
        { value: "7.8 kg", label: "Weight", detail: "light on climbs and easy to carry" },
        { value: "22", label: "Gears", detail: "for climbs and flats" },
        { value: "50 mm", label: "Wheels", detail: "a profile that cuts the wind" },
        { value: "Disc", label: "Brakes", detail: "stops well even in the rain" },
      ],
      differentials: [
        { title: "New, with an invoice", description: "Assembled and tuned, with an invoice and a 12-month frame warranty." },
        { title: "Carbon all over", description: "A carbon frame and fork keep the bike light and steady in corners." },
        { title: "Brakes you can trust", description: "Hydraulic discs stop the same in the dry and the wet, with a light touch." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Ask your questions", description: "Ask for more photos, the frame measurements or help choosing a size." },
        stepDeal,
      ],
      inTheBox: ["Trilho R1, assembled", "Basic tool kit", "Front and rear reflectors", "Invoice and manual"],
      faq: [
        { question: "Is the bike new?", answer: "Yes, brand new, assembled and tuned before delivery, with an invoice." },
        { question: "Which size should I pick?", answer: "It depends on your height. Send it on WhatsApp and the seller will suggest 52, 54 or 56." },
        { question: "Is there a warranty?", answer: "Yes, a 12-month frame warranty from the invoice date." },
        faqPayment,
        faqDelivery,
      ],
      price: "R$ 8,490",
      whatsappMessage: "Hi! I saw the Trilho R1 page and would like more information.",
    },

    // ---------- Headphones ----------
    {
      label: "Headphones",
      lead: "Your headphones",
      example: "Example: Eco 700, fictional headphones",
      ...comFotos(fotos.fone, "Silver headphones on a black surface", [
        "Silver headphones seen from above",
        "Black headphones, front view, in black and white",
        "Black wireless headphones on a dark background",
      ]),
      specs: [
        {
          category: "Sound",
          items: [
            { label: "Drivers", value: "40 mm" },
            { label: "Noise canceling", value: "Active" },
            { label: "Frequency", value: "20 Hz to 20 kHz" },
            { label: "Microphones", value: "4, for calls" },
          ],
        },
        {
          category: "Battery and connection",
          items: [
            { label: "Battery", value: "Up to 30 h" },
            { label: "Fast charge", value: "10 min for 3 h of use" },
            { label: "Connection", value: "Bluetooth 5.3 and 3.5 mm cable" },
            { label: "Weight", value: "250 g" },
          ],
        },
      ],
      highlights: [
        { value: "30 h", label: "Battery", detail: "a week of use without charging" },
        { value: "250 g", label: "Weight", detail: "comfortable for hours" },
        { value: "10 min", label: "Charge", detail: "gives 3 hours of music" },
        { value: "4", label: "Microphones", detail: "a clear voice on calls" },
      ],
      differentials: [
        { title: "New, with an invoice", description: "Sealed, with an invoice and a 12-month manufacturer's warranty." },
        { title: "Quiet when you need it", description: "Noise canceling cuts out the noise of the bus, the plane and the office." },
        { title: "Battery for the week", description: "Up to 30 hours of music, and 10 minutes plugged in give you 3 more." },
        directContact,
      ],
      steps: [
        stepChat,
        { title: "Ask your questions", description: "Ask for more photos, a video of the headphones or any other details you need." },
        stepDeal,
      ],
      inTheBox: ["Eco 700", "Hard case", "USB-C cable", "1.2 m 3.5 mm cable", "Invoice and manual"],
      faq: [
        { question: "Are the headphones new?", answer: "Yes, brand new and sealed, with an invoice." },
        { question: "Do they work with any phone?", answer: "Yes. They connect via Bluetooth to Android, iPhone and computers, and also with the 3.5 mm cable." },
        { question: "Is there a warranty?", answer: "Yes, a 12-month manufacturer's warranty from the invoice date." },
        faqPayment,
        faqDelivery,
      ],
      price: "R$ 1,290",
      whatsappMessage: "Hi! I saw the Eco 700 page and would like more information.",
    },
  ],
};
