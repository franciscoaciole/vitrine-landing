// src/app/page.tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Gallery from "@/components/Gallery";
import Specs from "@/components/Specs";
import Highlights from "@/components/Highlights";
import Differentials from "@/components/Differentials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { product } from "@/config/product";
import { SITE_URL } from "@/data/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.seo.title,
  url: SITE_URL,
  image: `${SITE_URL}${product.gallery[0]?.src ?? ""}`,
  description: product.seo.description,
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

      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Gallery />
        <Specs />
        <Highlights />
        <Differentials />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}
