// src/app/en/layout.tsx
import Documento, { metadataComum } from "@/components/Documento";

export const metadata = metadataComum;

export default function LayoutEn({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Documento lang="en">{children}</Documento>;
}
