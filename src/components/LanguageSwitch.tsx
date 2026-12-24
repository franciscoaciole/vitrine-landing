// src/components/LanguageSwitch.tsx
"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { LANGS, LANG_INFO, type Lang } from "@/config/product";
import { useLang, useSite } from "@/components/ProductContext";

/**
 * Troca de idioma, como no portfólio do autor: a sigla no fim do menu; ao
 * tocar, abre a lista com os três idiomas. Fecha com Esc, com toque fora ou
 * ao rolar a página.
 */
export default function LanguageSwitch() {
  const { lang, setLang } = useLang();
  const { ui } = useSite();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    const startY = window.scrollY;
    const scrolled = () => {
      if (Math.abs(window.scrollY - startY) > 40) close();
    };
    window.addEventListener("pointerdown", outside);
    window.addEventListener("focusin", outside);
    window.addEventListener("keydown", escape);
    window.addEventListener("scroll", scrolled, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("focusin", outside);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", scrolled);
    };
  }, [open]);

  function choose(event: MouseEvent<HTMLButtonElement>, next: Lang) {
    setOpen(false);
    setLang(next);
    // Quem veio pelo teclado volta para o botão
    if (!event.detail) buttonRef.current?.focus({ preventScroll: true });
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="lista-de-idiomas"
        aria-label={`${lang.toUpperCase()}, ${ui.language.label}: ${LANG_INFO[lang].name}`}
        onClick={() => setOpen(!open)}
        className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-full px-2.5 font-semibold transition-colors hover:text-accent"
      >
        {lang.toUpperCase()}
        <svg
          aria-hidden="true"
          width="10"
          height="10"
          viewBox="0 0 10 10"
          className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <ul
        id="lista-de-idiomas"
        hidden={!open}
        className="absolute right-0 top-[calc(100%+0.75rem)] min-w-40 overflow-hidden rounded-2xl border border-line bg-surface py-1.5 shadow-2xl"
      >
        {LANGS.map((code) => (
          <li key={code}>
            <button
              type="button"
              lang={LANG_INFO[code].tag}
              aria-current={code === lang || undefined}
              onClick={(event) => choose(event, code)}
              className={`flex min-h-11 w-full items-center justify-between gap-4 px-4 text-left transition-colors hover:text-foreground ${
                code === lang ? "font-semibold text-foreground" : "text-muted"
              }`}
            >
              {LANG_INFO[code].name}
              {code === lang && <span aria-hidden="true" className="h-0.5 w-3.5 rounded-full bg-accent" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
