// src/components/FinalCTA.tsx
"use client";

import { useState } from "react";
import { product, whatsappNumber } from "@/config/product";

export default function FinalCTA() {
  const [showDemoNotice, setShowDemoNotice] = useState(false);
  const { cta, price } = product;

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(cta.whatsappMessage)}`
    : null;

  const buttonClass =
    "group mt-10 inline-flex items-center gap-3 rounded-full bg-accent text-background font-semibold pl-8 pr-2 py-2 text-lg transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/50";

  const buttonInner = (
    <>
      {cta.buttonText}
      <span className="grid h-12 w-12 place-items-center rounded-full bg-background text-accent transition-transform duration-300 group-hover:rotate-45">
        ↗
      </span>
    </>
  );

  return (
    <section id="contato" className="px-4 md:px-8 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-[radial-gradient(80%_120%_at_50%_0%,rgba(198,255,61,0.16),transparent_60%)] px-6 py-20 md:py-28 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">05 / Contato</p>
        <h2 className="mt-5 text-5xl md:text-8xl font-semibold tracking-[-0.04em] leading-[0.9] max-w-4xl mx-auto">
          {cta.title}
        </h2>
        <p className="mt-6 text-muted text-base md:text-lg max-w-xl mx-auto">{cta.text}</p>

        {price.value && (
          <div className="mt-10">
            <p className="font-serif italic text-6xl md:text-7xl text-accent">{price.value}</p>
            {price.note && <p className="mt-3 text-sm text-muted">{price.note}</p>}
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
            {buttonInner}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setShowDemoNotice(true)}
            aria-controls="demo-notice"
            className={buttonClass}
          >
            {buttonInner}
          </button>
        )}

        <p
          id="demo-notice"
          role="status"
          aria-live="polite"
          className="mt-6 min-h-5 text-sm text-foreground/80"
        >
          {!whatsappLink && showDemoNotice ? cta.demoNotice : ""}
        </p>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Resposta pelo WhatsApp · Sem cadastro · Pagamento combinado direto
        </p>
      </div>
    </section>
  );
}
