// src/config/content.ts
//
// Junta os três idiomas. O português (pt) é a base do site.

import type { Lang, SiteConfig } from "@/config/product";
import { pt } from "@/config/textos/pt";
import { en } from "@/config/textos/en";
import { es } from "@/config/textos/es";

export const content: Record<Lang, SiteConfig> = { pt, en, es };

/** Textos da base, para o que roda no servidor (SEO, manifest, sitemap). */
export const site = pt;
