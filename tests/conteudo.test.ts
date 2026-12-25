import { describe, expect, it } from "vitest";
import { content } from "@/config/content";
import { LANGS } from "@/config/product";

/** Lista os caminhos de chaves de um objeto, para comparar a forma dos textos entre idiomas. */
function shape(value: unknown, path = ""): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((item, i) => shape(item, `${path}[${i}]`))];
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, item]) => shape(item, path ? `${path}.${key}` : key));
  }
  return [path];
}

const pt = content.pt;

describe("conteúdo nos três idiomas", () => {
  it.each(LANGS.filter((lang) => lang !== "pt"))("%s tem a mesma forma do português", (lang) => {
    expect(shape(content[lang])).toEqual(shape(pt));
  });

  it("as fotos são as mesmas em todos os idiomas", () => {
    for (const lang of LANGS) {
      content[lang].catalog.forEach((item, i) => {
        expect(item.image.src).toBe(pt.catalog[i].image.src);
        expect(item.gallery.map((photo) => photo.src)).toEqual(pt.catalog[i].gallery.map((photo) => photo.src));
      });
    }
  });
});

describe("cada produto do catálogo", () => {
  it.each(pt.catalog.map((item) => [item.label, item] as const))("%s está completo", (_label, item) => {
    expect(item.gallery.length).toBeGreaterThanOrEqual(3);
    expect(item.specs.length).toBeGreaterThan(0);
    expect(item.faq.length).toBeGreaterThan(0);
    for (const photo of [item.image, ...item.gallery]) {
      expect(photo.alt.trim().length).toBeGreaterThan(0);
      expect(photo.credit?.href).toMatch(/^https:\/\/unsplash\.com\/photos\//);
    }
  });
});

describe("privacidade", () => {
  it("nenhum texto do site traz número de telefone ou link direto do WhatsApp", () => {
    const all = JSON.stringify(content);
    expect(all).not.toMatch(/wa\.me\/\d/);
    expect(all).not.toMatch(/\+?55\s?\(?\d{2}\)?\s?9?\d{4}-?\d{4}/);
  });
});
