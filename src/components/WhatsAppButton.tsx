// src/components/WhatsAppButton.tsx
"use client";

import { useId, useState } from "react";
import { track } from "@vercel/analytics";
import { whatsappNumber } from "@/config/product";
import { useItem, useSite } from "@/components/ProductContext";

interface WhatsAppButtonProps {
  /** De onde veio o clique, para o evento no Analytics. */
  origem: string;
  className?: string;
  /** Alinhamento do aviso do modo demonstração. */
  noticeClassName?: string;
}

/**
 * Botão de conversão. Com número configurado, abre o WhatsApp com a mensagem
 * pronta; sem número, mostra o aviso do modo demonstração. Os dois casos
 * geram o evento whatsapp_click.
 */
export default function WhatsAppButton({ origem, className = "", noticeClassName = "" }: WhatsAppButtonProps) {
  const [showDemoNotice, setShowDemoNotice] = useState(false);
  const noticeId = useId();
  const { cta, ui } = useSite();
  const { whatsappMessage } = useItem();

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : null;

  const buttonClass = `group inline-flex items-center gap-4 rounded-full bg-foreground text-background font-medium pl-7 pr-2 py-2 text-[1.05rem] transition-colors hover:bg-accent focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 ${className}`;

  const inner = (
    <>
      {cta.buttonText}
      <span className="grid h-11 w-11 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45">
        ↗
      </span>
    </>
  );

  return (
    <>
      {whatsappLink ? (
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${cta.buttonText} ${ui.whatsappAria}`}
          onClick={() => track("whatsapp_click", { origem, modo: "real" })}
          className={buttonClass}
        >
          {inner}
        </a>
      ) : (
        <button
          type="button"
          aria-controls={noticeId}
          onClick={() => {
            track("whatsapp_click", { origem, modo: "demonstracao" });
            setShowDemoNotice(true);
          }}
          className={buttonClass}
        >
          {inner}
        </button>
      )}
      <p id={noticeId} role="status" aria-live="polite" className={`min-h-5 text-sm ${noticeClassName}`}>
        {!whatsappLink && showDemoNotice ? cta.demoNotice : ""}
      </p>
    </>
  );
}
