// src/lib/idioma.ts
import { LANG_INFO, LANGS, type Lang } from "@/config/product";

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

/**
 * Script da página 404, que é um HTML só para o site inteiro. Roda antes de a
 * tela aparecer e põe no <html> o idioma do endereço ("/en/x" em inglês); em
 * outro endereço, segue a regra de pickStartLang. O CSS mostra só esse idioma.
 * É texto porque roda sem esperar o React; os testes conferem que ele e as
 * funções acima dão o mesmo resultado.
 */
export const SCRIPT_IDIOMA_404 = `(function () {
  var tags = ${JSON.stringify(Object.fromEntries(LANGS.map((lang) => [lang, LANG_INFO[lang].tag])))};
  var path = location.pathname.match(/^\\/(en|es)(?:\\/|$)/);
  var lang = path && path[1];
  if (!lang) {
    try { lang = localStorage.getItem("idioma"); } catch (e) {}
    if (!Object.prototype.hasOwnProperty.call(tags, lang)) {
      var read = (navigator.languages || []).map(function (item) { return item.slice(0, 2).toLowerCase(); });
      lang = read.indexOf("pt") >= 0 ? "pt" : read.filter(function (item) { return item === "en" || item === "es"; })[0] || "en";
    }
  }
  document.documentElement.lang = tags[lang];
})()`;
