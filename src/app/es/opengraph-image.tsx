// src/app/es/opengraph-image.tsx
import { imagemCompartilhamento } from "@/lib/imagemCompartilhamento";

export const alt = "Vitrine: plantilla de landing page que vende por WhatsApp";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return imagemCompartilhamento("es");
}
