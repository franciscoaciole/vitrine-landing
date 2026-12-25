// src/components/ProductContext.tsx
"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { LANGS, LANG_INFO, type CatalogItem, type Lang, type SiteConfig } from "@/config/product";
import { content } from "@/config/content";

interface PageState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  index: number;
  setIndex: (index: number) => void;
}

const PageContext = createContext<PageState>({
  lang: "pt",
  setLang: () => {},
  index: 0,
  setIndex: () => {},
});

const STORAGE_KEY = "idioma";
const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang);

/** Idioma pelo endereço: "/" português, "/en" inglês, "/es" espanhol. */
function langFromPath(): Lang {
  const match = window.location.pathname.match(/^\/(en|es)(?:\/|$)/);
  return match ? (match[1] as Lang) : "pt";
}

function pathFor(lang: Lang) {
  return LANG_INFO[lang].path + window.location.search + window.location.hash;
}

function mark(lang: Lang) {
  document.documentElement.lang = LANG_INFO[lang].tag;
  document.title = content[lang].seo.title;
}

/**
 * Guarda o idioma e o produto que a página está mostrando. O idioma segue o
 * endereço; trocar não recarrega a página. Em "/", a primeira visita abre no
 * idioma do navegador, e depois vale a última escolha feita no menu.
 */
export function PageProvider({ initialLang, children }: { initialLang: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const fromPath = langFromPath();
    if (fromPath !== "pt") {
      setLangState(fromPath);
      mark(fromPath);
      return;
    }
    // Buscadores e testes ficam no português, que é a página de "/"
    if (navigator.webdriver || /bot|crawl|spider|lighthouse/i.test(navigator.userAgent)) return;
    let chosen: string | null = null;
    try {
      chosen = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* navegador sem armazenamento */
    }
    let start: Lang = "pt";
    if (isLang(chosen)) {
      start = chosen;
    } else {
      // Quem lê português em qualquer posição fica no português; outra língua vai para o inglês
      const read = (navigator.languages || []).map((item) => item.slice(0, 2).toLowerCase());
      start = read.includes("pt") ? "pt" : (read.find((item) => item === "en" || item === "es") as Lang) || "en";
    }
    if (start !== "pt") {
      window.history.replaceState(window.history.state, "", pathFor(start));
      setLangState(start);
      mark(start);
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      const next = langFromPath();
      setLangState(next);
      mark(next);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* navegador sem armazenamento */
    }
    window.history.replaceState(window.history.state, "", pathFor(next));
    setLangState(next);
    mark(next);
  }, []);

  return <PageContext.Provider value={{ lang, setLang, index, setIndex }}>{children}</PageContext.Provider>;
}

/** Idioma atual e a função que troca de idioma. */
export function useLang() {
  const { lang, setLang } = useContext(PageContext);
  return { lang, setLang };
}

/** Textos do site no idioma atual. */
export function useSite(): SiteConfig {
  return content[useContext(PageContext).lang];
}

/** Produto escolhido no topo, no idioma atual. */
export function useItem(): CatalogItem {
  const { lang, index } = useContext(PageContext);
  const catalog = content[lang].catalog;
  return catalog[index] ?? catalog[0];
}

/** Índice do produto escolhido e a função que troca de produto. */
export function useProductChoice() {
  const { index, setIndex } = useContext(PageContext);
  return { index, setIndex };
}
