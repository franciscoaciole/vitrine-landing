// src/app/global-not-found.tsx: a página 404 de qualquer endereço que não existe.
import type { Metadata } from "next";
import AnimatedTitle from "@/components/AnimatedTitle";
import Documento from "@/components/Documento";
import VitrineApagada from "@/components/VitrineApagada";
import { content } from "@/config/content";
import { fotos } from "@/config/fotos";
import { LANGS, LANG_INFO, type Lang } from "@/config/product";
import { SCRIPT_IDIOMA_404 } from "@/lib/idioma";

// O título fica em VitrineApagada, porque muda com o idioma
export const metadata: Metadata = {
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
};

const titulos = Object.fromEntries(LANGS.map((lang) => [lang, content[lang].ui.notFound.pageTitle])) as Record<Lang, string>;
const foto = fotos.fone.hero;

export default function GlobalNotFound() {
  return (
    <Documento lang="pt">
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_IDIOMA_404 }} />
      <main className="pagina-404 flex min-h-svh flex-1 flex-col overflow-hidden text-center">
        <VitrineApagada foto={foto.src} titulos={titulos} />
        {LANGS.map((lang) => {
          const texto = content[lang].ui.notFound;
          return (
            <div key={lang} lang={LANG_INFO[lang].tag} className="so-idioma relative px-6 pb-8">
              <AnimatedTitle
                as="h1"
                className="t-h2 mx-auto max-w-3xl"
                parts={[{ text: texto.title }, { text: texto.accent, accent: true }]}
              />
              <p className="t-lead mx-auto mt-4 max-w-md">{texto.text}</p>
              <a
                href={LANG_INFO[lang].path}
                className="acende-tudo mt-7 inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3.5 font-medium text-background transition-colors hover:bg-accent"
              >
                {texto.button}
              </a>
              {foto.credit && (
                <p className="mt-6 text-sm text-muted">
                  {texto.photoBy}{" "}
                  <a
                    href={foto.credit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-2 underline underline-offset-4 transition-colors hover:text-foreground"
                  >
                    {foto.credit.name}
                  </a>
                </p>
              )}
            </div>
          );
        })}
      </main>
    </Documento>
  );
}
