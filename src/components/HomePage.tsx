// src/components/HomePage.tsx
import type { Lang } from "@/config/product";
import { content } from "@/config/content";
import { SITE_URL } from "@/data/site";
import { LANG_INFO } from "@/config/product";
import { PageProvider } from "@/components/ProductContext";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Specs from "@/components/Specs";
import Highlights from "@/components/Highlights";
import Differentials from "@/components/Differentials";
import HowToBuy from "@/components/HowToBuy";
import Faq from "@/components/Faq";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

/** A página inteira, num dos três idiomas (/, /en e /es usam este componente). */
export default function HomePage({ lang }: { lang: Lang }) {
  const site = content[lang];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.seo.title,
    url: `${SITE_URL}${LANG_INFO[lang].path === "/" ? "" : LANG_INFO[lang].path}`,
    inLanguage: LANG_INFO[lang].tag,
    description: site.seo.description,
  };

  return (
    <PageProvider initialLang={lang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main>
        <Hero />
        <Gallery />
        <Specs />
        <Highlights />
        <Differentials />
        <HowToBuy />
        <Faq />
        <FinalCTA />
        <Footer />
      </main>
    </PageProvider>
  );
}
