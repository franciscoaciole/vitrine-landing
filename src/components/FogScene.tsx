// src/components/FogScene.tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Vitrine embaçada: a cena aparece duas vezes, uma nítida por baixo e uma
 * desfocada por cima. O cursor (ou o dedo) apaga a parte desfocada, como quem
 * limpa o vidro, e o embaçado volta devagar.
 */
export default function FogScene({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const fog = fogRef.current;
    if (!root || !fog) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fog.style.display = "none";
      return;
    }

    // Toque (celular e tablet): o vidro desembaça sozinho e o produto fica à vista
    if (window.matchMedia("(hover: none)").matches) {
      fog.style.transition = "opacity 1.4s cubic-bezier(0.2, 0.7, 0.2, 1)";
      const timer = window.setTimeout(() => {
        fog.style.opacity = "0";
      }, 500);
      return () => window.clearTimeout(timer);
    }

    // Máscara em baixa resolução: branco = embaçado, transparente = limpo
    const SCALE = 6;
    const mask = document.createElement("canvas");
    const ctx = mask.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let last: { x: number; y: number } | null = null;
    let dirty = true;
    let frame = 0;
    let lastPaint = 0;
    let autoFrame = 0;
    let touched = false;

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      mask.width = Math.max(1, Math.round(width / SCALE));
      mask.height = Math.max(1, Math.round(height / SCALE));
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, mask.width, mask.height);
      dirty = true;
    };

    const dab = (x: number, y: number) => {
      const radius = Math.max(70, width * 0.075) / SCALE;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
      grad.addColorStop(0, "rgba(0,0,0,1)");
      grad.addColorStop(0.55, "rgba(0,0,0,0.7)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const wipe = (px: number, py: number) => {
      const x = px / SCALE;
      const y = py / SCALE;
      ctx.globalCompositeOperation = "destination-out";
      if (last) {
        const steps = Math.max(1, Math.ceil(Math.hypot(x - last.x, y - last.y) / 2));
        for (let i = 1; i <= steps; i++) {
          dab(last.x + ((x - last.x) * i) / steps, last.y + ((y - last.y) * i) / steps);
        }
      } else {
        dab(x, y);
      }
      ctx.globalCompositeOperation = "source-over";
      last = { x, y };
      dirty = true;
    };

    const tick = (now: number) => {
      // o vidro embaça de novo aos poucos
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(255,255,255,0.006)";
      ctx.fillRect(0, 0, mask.width, mask.height);
      dirty = true;
      if (dirty && now - lastPaint > 50) {
        const url = `url(${mask.toDataURL()})`;
        fog.style.setProperty("mask-image", url);
        fog.style.setProperty("-webkit-mask-image", url);
        lastPaint = now;
        dirty = false;
      }
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      wipe(event.clientX - rect.left, event.clientY - rect.top);
    };
    const onLeave = () => {
      last = null;
    };
    const stopAuto = () => {
      touched = true;
      cancelAnimationFrame(autoFrame);
      last = null;
    };

    // Sem cursor (celular) ou antes do primeiro movimento: um pano passa sozinho
    const autoWipe = () => {
      const start = performance.now();
      const step = (now: number) => {
        if (touched) return;
        const t = Math.min((now - start) / 2400, 1);
        wipe(width * (0.35 + 0.55 * t), height * (0.42 + Math.sin(t * Math.PI * 2.4) * 0.12));
        if (t < 1) autoFrame = requestAnimationFrame(step);
        else last = null;
      };
      autoFrame = requestAnimationFrame(step);
    };

    resize();
    frame = requestAnimationFrame(tick);
    const autoTimer = window.setTimeout(autoWipe, 600);
    window.addEventListener("resize", resize);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerenter", stopAuto, { once: true });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(autoFrame);
      window.clearTimeout(autoTimer);
      window.removeEventListener("resize", resize);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerenter", stopAuto);
    };
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0">
      {/* Cena nítida */}
      <div className="absolute inset-0">{children}</div>
      {/* Cena embaçada por cima, recortada pela máscara */}
      <div
        ref={fogRef}
        aria-hidden="true"
        className="absolute inset-0 [mask-size:100%_100%] [-webkit-mask-size:100%_100%]"
      >
        <div className="absolute inset-0 blur-[18px] brightness-[0.55] saturate-50 scale-105">{children}</div>
        <div className="absolute inset-0 bg-background/50" />
        <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle,var(--droplet)_1px,transparent_1.6px)] [background-size:23px_29px]" />
      </div>
    </div>
  );
}
