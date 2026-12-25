// src/lib/idioma.ts
import { LANGS, type Lang } from "@/config/product";

export const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang);

/** Idioma pelo endereço: "/" português, "/en" inglês, "/es" espanhol. */
export function langFromPathname(pathname: string): Lang {
  const match = pathname.match(/^\/(en|es)(?:\/|$)/);
  return match ? (match[1] as Lang) : "pt";
}

/**
 * Idioma da primeira visita em "/": vale a última escolha guardada; sem
 * escolha, quem lê português em qualquer posição fica no português, quem lê
 * inglês ou espanhol vai para o primeiro dos dois, e o resto vai para o inglês.
 */
export function pickStartLang(saved: string | null, languages: readonly string[]): Lang {
  if (isLang(saved)) return saved;
  const read = languages.map((item) => item.slice(0, 2).toLowerCase());
  if (read.includes("pt")) return "pt";
  return (read.find((item) => item === "en" || item === "es") as Lang | undefined) ?? "en";
}
