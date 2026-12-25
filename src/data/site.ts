// URL pública do site, usada em SEO, sitemap e robots.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vitrine-fa.vercel.app";

// Versões por idioma (hreflang). O Next não junta o alternates do layout com o da
// página, então cada página precisa repetir a lista.
export const HREFLANG = { "pt-BR": "/", en: "/en", es: "/es" };
