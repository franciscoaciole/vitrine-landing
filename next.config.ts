import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; " +
      "base-uri 'self'; " +
      "form-action 'self' https://wa.me; " +
      "frame-ancestors 'none'; " +
      "object-src 'none'; " +
      "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://vitals.vercel-insights.com; " +
      "style-src 'self' 'unsafe-inline'; " +
      "img-src 'self' data: blob:; " +
      "font-src 'self' data:; " +
      "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com; " +
      "upgrade-insecure-requests",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
];

const nextConfig: NextConfig = {
  // Uma página 404 para o site todo (src/app/global-not-found.tsx): com um layout
  // raiz por idioma, não há um layout único onde encaixar um not-found.tsx comum.
  experimental: { globalNotFound: true },
  images: {
    // Só WebP: no AVIF, mesmo com qualidade 95, as fotos escuras saíam com 7 a 34 KB e perdiam detalhe.
    formats: ["image/webp"],
    qualities: [75, 100],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
