// src/components/Documento.tsx
import type { Metadata } from "next";
import { Inter_Tight, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { HREFLANG, SITE_URL } from "@/data/site";
import { site } from "@/config/content";
import { LANG_INFO, type Lang } from "@/config/product";
import { alt, contentType, size } from "@/app/opengraph-image";
import "@/app/globals.css";

// Títulos: Inter Tight. Texto e rótulos: Inter.
const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

// A imagem de "/" fica fora da pasta (pt) para manter o endereço /opengraph-image,
// então o Next não a liga sozinho à página. /en e /es usam as próprias.
const imagem = { alt, type: contentType, ...size };

/** Metadata comum; /en e /es trocam os textos nas próprias páginas. */
export const metadataComum: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
    languages: HREFLANG,
  },
  title: site.seo.title,
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: site.seo.siteName,
  authors: [{ name: site.footer.owner }],
  creator: site.footer.owner,
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    type: "website",
    locale: "pt_BR",
    siteName: site.seo.siteName,
    url: SITE_URL,
    images: { url: "/opengraph-image", ...imagem },
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: { url: "/twitter-image", ...imagem },
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * O documento (html e body) das três páginas. Cada idioma tem o próprio layout
 * raiz, para o HTML já sair do servidor com o lang certo.
 */
export default function Documento({ lang, children }: Readonly<{ lang: Lang; children: React.ReactNode }>) {
  return (
    <html
      lang={LANG_INFO[lang].tag}
      // Os scripts abaixo e o da página 404 mexem no <html> antes de o React assumir
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Marca que o JavaScript está ativo: só então os títulos começam escondidos */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}