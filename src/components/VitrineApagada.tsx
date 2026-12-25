// src/components/VitrineApagada.tsx
"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { LANGS, LANG_INFO, type Lang } from "@/config/product";

/** Quanto tempo a luz espera, depois do último gesto, para voltar a andar sozinha. */
const ESPERA = 2500;

// O idioma é escolhido uma vez, pelo script da página, antes de o React assumir
const semMudancas = () => () => {};
const idiomaDaTela = (): Lang => LANGS.find((lang) => LANG_INFO[lang].tag === document.documentElement.lang) ?? "pt";
const idiomaNoServidor = (): Lang => "pt";

/**
 * Cena da página 404: um "404" no escuro, com um fone no lugar do zero, e uma
 * luz que passeia sozinha e segue o mouse ou o dedo. Só transform é animado.
 * Com movimento reduzido, a luz fica parada e a cena, mais clara.
 */
export default function VitrineApagada({ foto, titulos }: { foto: string; titulos: Record<Lang, string> }) {
  const palcoRef = useRef<HTMLDivElement>(null);
  const escuroRef = useRef<HTMLDivElement>(null);
  const fachoRef = useRef<HTMLDivElement>(null);
  const numeroRef = useRef<HTMLDivElement>(null);
  const lang = useSyncExternalStore(semMudancas, idiomaDaTela, idiomaNoServidor);

  useEffect(() => {
    const palco = palcoRef.current;
    const escuro = escuroRef.current;
    const facho = fachoRef.current;
    const numero = numeroRef.current;
    if (!palco || !escuro || !facho || !numero) return;

    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    let em = 0;
    let largura = 0;
    let meio = 0;
    let frame = 0;
    let x = 0;
    let y = 0;
    let gesto: { x: number; y: number; em: number } | null = null;

    // x e y contam a partir do meio do "404", que fica a "meio" pixels do topo
    const desenhar = () => {
      const altura = meio + y;
      escuro.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      facho.style.transform = `rotate(${Math.atan2(-x, altura)}rad) scale(${(Math.hypot(x, altura) / em) * 1.25})`;
    };

    const medir = () => {
      em = parseFloat(getComputedStyle(palco).fontSize);
      largura = palco.clientWidth;
      meio = numero.offsetTop + numero.offsetHeight / 2;
      desenhar();
    };

    const passo = (agora: number) => {
      const livre = !gesto || agora - gesto.em > ESPERA;
      const alvoX = livre || !gesto ? Math.sin(agora / 1150) * Math.min(em * 0.78, largura * 0.4) : gesto.x;
      const alvoY = livre || !gesto ? Math.sin(agora / 575) * em * 0.07 : gesto.y;
      const forca = livre ? 0.06 : 0.16;
      x += (alvoX - x) * forca;
      y += (alvoY - y) * forca;
      desenhar();
      frame = requestAnimationFrame(passo);
    };

    const mover = (event: PointerEvent) => {
      const area = palco.getBoundingClientRect();
      // Toque só vale no palco; o mouse vale na página toda
      if (event.pointerType !== "mouse" && !palco.contains(event.target as Node)) return;
      gesto = {
        x: event.clientX - area.left - largura / 2,
        y: Math.max(-0.4 * em, Math.min(0.35 * em, event.clientY - area.top - meio)),
        em: performance.now(),
      };
    };

    const ligar = () => {
      cancelAnimationFrame(frame);
      if (reduzido.matches) {
        x = 0;
        y = 0;
        desenhar();
      } else {
        frame = requestAnimationFrame(passo);
      }
    };

    medir();
    ligar();
    window.addEventListener("resize", medir);
    window.addEventListener("pointermove", mover);
    window.addEventListener("pointerdown", mover);
    reduzido.addEventListener("change", ligar);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", medir);
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerdown", mover);
      reduzido.removeEventListener("change", ligar);
    };
  }, []);

  return (
    <>
      <title>{titulos[lang]}</title>
      <div ref={palcoRef} aria-hidden="true" className="apagada">
        <div ref={numeroRef} className="apagada-404 apagada-acende">
          <span className="apagada-4">4</span>
          <span className="apagada-fone">
            <Image src={foto} alt="" width={1500} height={1000} sizes="(min-width: 768px) 900px, 80vw" quality={100} preload draggable={false} />
          </span>
          <span className="apagada-4">4</span>
        </div>
        <div ref={escuroRef} className="apagada-escuro" />
        <div className="apagada-acende absolute inset-0">
          <div ref={fachoRef} className="apagada-facho" />
        </div>
        {/* O chão do palco se desfaz no fundo da página */}
        <div className="absolute inset-x-0 bottom-0 h-[8%] bg-gradient-to-t from-background to-transparent" />
      </div>
    </>
  );
}
