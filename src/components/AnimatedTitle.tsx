// src/components/AnimatedTitle.tsx
"use client";

import { useEffect, useRef, type ElementType } from "react";

export interface TitlePart {
  text: string;
  /** Parte em destaque (cor champanhe com um brilho que passa uma vez). */
  accent?: boolean;
}

interface AnimatedTitleProps {
  parts: TitlePart[];
  as?: ElementType;
  className?: string;
}

/**
 * Título que sobe palavra por palavra de dentro de uma máscara quando entra na
 * tela. A parte em destaque ganha um brilho que atravessa as letras uma vez.
 * Sem JavaScript, ou com movimento reduzido, o título aparece parado.
 */
export default function AnimatedTitle({ parts, as: Tag = "h2", className = "" }: AnimatedTitleProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      node.classList.add("is-in");
      return;
    }
    // Já está na tela ao abrir: anima na hora, sem depender do observador
    const frame = requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) node.classList.add("is-in");
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-in");
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  let index = 0;

  return (
    <Tag ref={ref} className={`anim-title ${className}`}>
      {parts.filter((part) => part.text.trim()).map((part, partIndex, list) => {
        const words = part.text.split(" ").filter(Boolean);
        return (
          <span key={partIndex} className={part.accent ? "accent-word" : undefined}>
            {words.map((word, wordIndex) => {
              const i = index++;
              return (
                <span key={wordIndex}>
                  <span className="anim-word">
                    <span
                      className={part.accent ? "anim-inner anim-shine" : "anim-inner"}
                      style={{ ["--i" as string]: i }}
                    >
                      {word}
                    </span>
                  </span>
                  {wordIndex < words.length - 1 || partIndex < list.length - 1 ? " " : ""}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
