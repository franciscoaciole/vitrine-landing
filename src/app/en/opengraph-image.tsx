// src/app/en/opengraph-image.tsx
import { imagemCompartilhamento } from "@/lib/imagemCompartilhamento";

export const alt = "Vitrine: a landing page template that sells on WhatsApp";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return imagemCompartilhamento("en");
}
