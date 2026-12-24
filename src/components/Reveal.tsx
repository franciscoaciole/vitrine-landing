// src/components/Reveal.tsx
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em milissegundos. */
  delay?: number;
}

/**
 * Entrada suave quando o conteúdo aparece na tela. O conteúdo nasce visível
 * (funciona sem JavaScript) e só é escondido se ainda estiver abaixo da tela.
 */
export default function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"shown" | "waiting" | "revealed">("shown");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setState("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("revealed");
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const motion = state === "waiting" ? "reveal" : state === "revealed" ? "reveal is-visible" : "";

  return (
    <div ref={ref} className={`${motion} ${className}`} style={{ transitionDelay: `${Math.min(delay, 200)}ms` }}>
      {children}
    </div>
  );
}
