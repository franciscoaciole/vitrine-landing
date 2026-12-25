// src/app/(pt)/layout.tsx
import Documento, { metadataComum } from "@/components/Documento";

export const metadata = metadataComum;

export default function LayoutPt({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Documento lang="pt">{children}</Documento>;
}
