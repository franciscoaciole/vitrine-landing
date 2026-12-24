// src/components/FogGlass.tsx
"use client";

import { useEffect, useRef } from "react";

/**
 * Vidro embaçado da vitrine: o cursor (ou o dedo) limpa o vidro e revela o produto.
 * O embaçado volta devagar. Sem animação para quem prefere movimento reduzido.
 */
export default function FogGlass() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      canvas.style.display = "none";
      return;
    }

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = { x: -1, y: -1 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Textura de névoa gerada uma vez
    const fog = document.createElement("canvas");
    const fogCtx = fog.getContext("2d");

    const paintFog = () => {
      if (!fogCtx) return;
      fog.width = canvas.width;
      fog.height = canvas.height;
      const g = fogCtx.createLinearGradient(0, 0, 0, fog.height);
      g.addColorStop(0, "rgba(196, 204, 200, 0.82)");
      g.addColorStop(1, "rgba(120, 128, 124, 0.78)");
      fogCtx.fillStyle = g;
      fogCtx.fillRect(0, 0, fog.width, fog.height);
      // gotas e manchas
      for (let i = 0; i < 900; i++) {
        const x = Math.random() * fog.width;
        const y = Math.random() * fog.height;
        const r = Math.random() * 2.2 * dpr + 0.4;
        fogCtx.fillStyle = `rgba(255,255,255,${Math.random() * 0.25})`;
        fogCtx.beginPath();
        fogCtx.arc(x, y, r, 0, Math.PI * 2);
        fogCtx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      paintFog();
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(fog, 0, 0);
    };

    const wipe = (x: number, y: number) => {
      ctx.globalCompositeOperation = "destination-out";
      const radius = Math.max(60, width * 0.07) * dpr;
      const steps = last.x < 0 ? 1 : Math.ceil(Math.hypot(x - last.x, y - last.y) / 12) || 1;
      for (let i = 1; i <= steps; i++) {
        const px = (last.x < 0 ? x : last.x + ((x - last.x) * i) / steps) * dpr;
        const py = (last.y < 0 ? y : last.y + ((y - last.y) * i) / steps) * dpr;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, radius);
        grad.addColorStop(0, "rgba(0,0,0,0.9)");
        grad.addColorStop(0.6, "rgba(0,0,0,0.35)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      last = { x, y };
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      wipe(event.clientX - rect.left, event.clientY - rect.top);
    };
    const onLeave = () => {
      last = { x: -1, y: -1 };
    };

    // A névoa volta aos poucos
    const regrow = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.004;
      ctx.drawImage(fog, 0, 0);
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(regrow);
    };

    // Sem cursor (celular) ou antes do primeiro movimento: um pano passa sozinho pelo vidro.
    let autoFrame = 0;
    let touched = false;
    const autoWipe = (start: number) => {
      const step = (now: number) => {
        if (touched) return;
        const t = Math.min((now - start) / 2600, 1);
        const x = width * (0.12 + 0.76 * t);
        const y = height * (0.5 + Math.sin(t * Math.PI * 2.2) * 0.16);
        wipe(x, y);
        if (t < 1) autoFrame = requestAnimationFrame(step);
        else last = { x: -1, y: -1 };
      };
      autoFrame = requestAnimationFrame(step);
    };
    const markTouched = () => {
      touched = true;
      cancelAnimationFrame(autoFrame);
    };

    resize();
    frame = requestAnimationFrame(regrow);
    const autoTimer = window.setTimeout(() => autoWipe(performance.now()), 700);
    canvas.addEventListener("pointerdown", markTouched, { once: true });
    canvas.addEventListener("mouseenter", markTouched, { once: true });
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(autoFrame);
      window.clearTimeout(autoTimer);
      canvas.removeEventListener("pointerdown", markTouched);
      canvas.removeEventListener("mouseenter", markTouched);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
