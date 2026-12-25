// src/app/opengraph-image.tsx
import { imagemCompartilhamento } from "@/lib/imagemCompartilhamento";

export const alt = "Vitrine: template de landing page que vende pelo WhatsApp";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return imagemCompartilhamento("pt");
}
