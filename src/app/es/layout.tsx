// src/app/es/layout.tsx
import Documento, { metadataComum } from "@/components/Documento";

export const metadata = metadataComum;

export default function LayoutEs({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Documento lang="es">{children}</Documento>;
}
