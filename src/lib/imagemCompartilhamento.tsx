// src/lib/imagemCompartilhamento.tsx
// Imagem de compartilhamento (WhatsApp, LinkedIn, X): gerada no build, nas cores da página.
// Cada idioma tem a sua, em opengraph-image.tsx de app/, app/en e app/es.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Lang } from "@/config/product";
import { content } from "@/config/content";

const textos: Record<Lang, { lead: string; line: string }> = {
  pt: { lead: "Seu produto", line: "Template em Next.js, em português, inglês e espanhol" },
  en: { lead: "Your product", line: "Next.js template in Portuguese, English and Spanish" },
  es: { lead: "Tu producto", line: "Plantilla en Next.js, en portugués, inglés y español" },
};


// A mesma fonte dos títulos do site (Inter Tight), lida do pacote no build
const fontFile = (weight: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/inter-tight/files/inter-tight-latin-${weight}-normal.woff`));

export async function imagemCompartilhamento(lang: Lang) {
  const { lead, line } = textos[lang];
  const [medium, semibold] = await Promise.all([fontFile(500), fontFile(600)]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(70% 90% at 50% 0%, #3a3126 0%, #0b0b0c 70%)",
          color: "#ece9e3",
          fontFamily: "Inter Tight",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 256 256">
            <rect width="256" height="256" rx="60" fill="#141416" />
            <path d="M62 70h132" stroke="#c9ad82" strokeWidth="16" strokeLinecap="round" />
            <path
              d="M76 104 128 192 180 104"
              fill="none"
              stroke="#e9d7b6"
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.02em" }}>Vitrine</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1, color: "#c9ad82" }}>
            {lead}
          </div>
          <div style={{ fontSize: 58, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.05, marginTop: 14 }}>
            {content[lang].hero.headlineRest}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#9a948a" }}>
          {line}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Inter Tight", data: medium, weight: 500, style: "normal" },
        { name: "Inter Tight", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
