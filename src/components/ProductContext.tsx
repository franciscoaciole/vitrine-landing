// src/components/ProductContext.tsx
"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { site, type CatalogItem } from "@/config/product";

interface ProductState {
  index: number;
  setIndex: (index: number) => void;
}

const ProductContext = createContext<ProductState>({ index: 0, setIndex: () => {} });

/** Guarda qual produto do catálogo a página está mostrando. */
export function ProductProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  return <ProductContext.Provider value={{ index, setIndex }}>{children}</ProductContext.Provider>;
}

/** Produto escolhido no topo. */
export function useItem(): CatalogItem {
  const { index } = useContext(ProductContext);
  return site.catalog[index] ?? site.catalog[0];
}

/** Índice do produto escolhido e a função que troca de produto. */
export function useProductChoice(): ProductState {
  return useContext(ProductContext);
}
