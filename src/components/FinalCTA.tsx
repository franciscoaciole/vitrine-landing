// src/components/FinalCTA.tsx
"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";
import AnimatedTitle from "@/components/AnimatedTitle";
import { product, whatsappNumber } from "@/config/product";

export default function FinalCTA() {
  const [showDemoNotice, setShowDemoNotice] = useState(false);
  const { cta, price } = product;

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(cta.whatsappMessage)}`
    : null;

  const buttonClass =
    "group mt-10 inline-flex items-center gap-4 rounded-full bg-foreground text-background font-medium pl-7 pr-2 py-2 text-[1.05rem] transition-colors hover:bg-accent focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/40";

  const buttonInner = (
    <>
      {cta.buttonText}
      <span className="grid h-11 w-11 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45">
        ↗
      </span>
    </>
  );

  return (
    <section id="contato" className="px-4 md:px-8 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-[radial-gradient(80%_120%_at_50%_0%,rgb(var(--accent-rgb)/0.12),transparent_60%)] px-6 py-20 md:py-28 text-center">
        <AnimatedTitle className="t-h2 max-w-3xl mx-auto" parts={[{ text: cta.title }]} />
        <p className="t-lead mt-5 max-w-xl mx-auto">{cta.text}</p>

        {price.value && (
          <div className="mt-12">
            <p className="t-num text-6xl md:text-7xl">{price.value}</p>
            {price.note && <p className="mt-3 text-sm text-muted">{price.note}</p>}
          </div>
        )}

        {whatsappLink ? (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${cta.buttonText} no WhatsApp`}
            onClick={() => track("whatsapp_click", { origem: "contato", modo: "real" })}
            className={buttonClass}
          >
            {buttonInner}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              track("whatsapp_click", { origem: "contato", modo: "demonstracao" });
              setShowDemoNotice(true);
            }}
            aria-controls="demo-notice"
            className={buttonClass}
          >
            {buttonInner}
          </button>
        )}

        <p id="demo-notice" role="status" aria-live="polite" className="mt-6 min-h-5 text-sm">
          {!whatsappLink && showDemoNotice ? cta.demoNotice : ""}
        </p>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted">
          <li>Resposta pelo WhatsApp</li>
          <li>Sem cadastro</li>
          <li>Pagamento combinado direto</li>
        </ul>
      </div>
    </section>
  );
}
