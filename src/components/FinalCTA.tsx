// src/components/FinalCTA.tsx
"use client";

import { useState } from "react";
import { product, whatsappNumber } from "@/config/product";

const buttonClass =
  "mt-10 inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 hover:scale-105 transition-all duration-300 text-black font-semibold px-10 py-5 rounded-full text-lg shadow-lg shadow-green-500/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-400/70";

export default function FinalCTA() {
  const [showDemoNotice, setShowDemoNotice] = useState(false);
  const { cta, price } = product;

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        cta.whatsappMessage
      )}`
    : null;

  return (
    <section className="relative bg-gradient-to-b from-black via-neutral-950 to-black text-white px-6 py-24 overflow-hidden">
      {/* Efeito de brilho decorativo ao fundo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 bg-green-500/20 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          {cta.title}
        </h2>

        <p className="mt-6 text-neutral-400 text-base md:text-lg">{cta.text}</p>

        {price.value && (
          <div className="mt-10">
            <p className="text-4xl md:text-5xl font-bold tracking-tight">
              {price.value}
            </p>
            {price.note && (
              <p className="mt-2 text-sm text-neutral-500">{price.note}</p>
            )}
          </div>
        )}

        {whatsappLink ? (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${cta.buttonText} no WhatsApp`}
            className={buttonClass}
          >
            {cta.buttonText}
          </a>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setShowDemoNotice(true)}
              aria-controls="demo-notice"
              className={buttonClass}
            >
              {cta.buttonText}
            </button>

            <p
              id="demo-notice"
              role="status"
              aria-live="polite"
              className={`mt-6 text-sm text-neutral-400 transition-opacity duration-300 ${
                showDemoNotice ? "opacity-100" : "opacity-0"
              }`}
            >
              {showDemoNotice ? cta.demoNotice : ""}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
