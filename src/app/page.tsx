// src/app/page.tsx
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
import { site } from "@/config/product";
import { ProductProvider } from "@/components/ProductContext";
import { SITE_URL } from "@/data/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.seo.title,
  url: SITE_URL,
  description: site.seo.description,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <ProductProvider>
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
      </ProductProvider>
    </>
  );
}
