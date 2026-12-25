import { describe, expect, it } from "vitest";
import { langFromPathname, pickStartLang } from "@/lib/idioma";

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
