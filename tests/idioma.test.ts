import { describe, expect, it } from "vitest";
import { LANG_INFO } from "@/config/product";
import { langFromPathname, pickStartLang, SCRIPT_IDIOMA_404 } from "@/lib/idioma";

describe("langFromPathname", () => {
  it("lê o idioma do começo do endereço", () => {
    expect(langFromPathname("/")).toBe("pt");
    expect(langFromPathname("/en")).toBe("en");
    expect(langFromPathname("/es/")).toBe("es");
  });

  it("não confunde palavras que só começam com en ou es", () => {
    expect(langFromPathname("/entrega")).toBe("pt");
    expect(langFromPathname("/especial")).toBe("pt");
  });
});

describe("pickStartLang", () => {
  it("respeita a última escolha feita no menu", () => {
    expect(pickStartLang("es", ["pt-BR"])).toBe("es");
  });

  it("ignora um valor guardado que não é idioma do site", () => {
    expect(pickStartLang("fr", ["pt-BR"])).toBe("pt");
  });

  it("fica no português para quem lê português em qualquer posição", () => {
    expect(pickStartLang(null, ["en-US", "pt-BR"])).toBe("pt");
  });

  it("usa o primeiro entre inglês e espanhol", () => {
    expect(pickStartLang(null, ["es-AR", "en"])).toBe("es");
    expect(pickStartLang(null, ["en-GB"])).toBe("en");
  });

  it("manda outras línguas para o inglês", () => {
    expect(pickStartLang(null, ["fr-FR", "de"])).toBe("en");
    expect(pickStartLang(null, [])).toBe("en");
  });
});

describe("script de idioma da página 404", () => {
  function run(pathname: string, saved: string | null, languages: string[]) {
    const document = { documentElement: { lang: "" } };
    new Function("location", "localStorage", "navigator", "document", SCRIPT_IDIOMA_404)(
      { pathname },
      { getItem: () => saved },
      { languages },
      document,
    );
    return document.documentElement.lang;
  }

  it.each(["/en/nada", "/es/nada", "/en", "/es/"])("segue o endereço em %s", (pathname) => {
    expect(run(pathname, "pt", ["pt-BR"])).toBe(LANG_INFO[langFromPathname(pathname)].tag);
  });

  it.each([
    ["es", ["pt-BR"]],
    ["fr", ["pt-BR"]],
    ["toString", ["es"]],
    [null, ["en-US", "pt-BR"]],
    [null, ["es-AR", "en"]],
    [null, ["fr-FR", "de"]],
    [null, []],
  ])("fora de /en e /es, escolhe como a página inicial (%s, %j)", (saved, languages) => {
    expect(run("/entrega", saved, languages)).toBe(LANG_INFO[pickStartLang(saved, languages)].tag);
  });
});
