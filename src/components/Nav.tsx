// src/components/Nav.tsx
"use client";

import { useSite } from "@/components/ProductContext";
import LanguageSwitch from "@/components/LanguageSwitch";
import Social from "@/components/Social";

export default function Nav() {
  const site = useSite();
  const { nav } = site.ui;
  const links = [
    { href: "#galeria", label: nav.gallery },
    { href: "#ficha", label: nav.specs },
    { href: "#como-comprar", label: nav.howToBuy },
    { href: "#duvidas", label: nav.faq },
  ];

  return (
    <>
      {/* Faixa escura atrás do menu: o texto que rola por baixo não briga com ele */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-background via-background/80 to-transparent"
      />
      <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-3 sm:px-4">
        <nav
          aria-label={nav.aria}
          className="glass flex items-center gap-1 rounded-full pl-4 sm:pl-5 pr-1.5 py-1.5 text-[0.9rem]"
        >
          <a href="#topo" className="py-1.5 font-display font-semibold tracking-[-0.01em] mr-1 sm:mr-3">
            {site.shortName}
          </a>
          <ul className="hidden lg:flex items-center gap-1 text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-full px-3 py-2 hover:text-foreground transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Social className="lg:ml-1 [&_a]:h-9 [&_a]:w-9" size={16} />
          <LanguageSwitch />
          <a
            href="#contato"
            aria-label={nav.cta}
            className="ml-1 whitespace-nowrap rounded-full bg-foreground text-background font-medium px-4 py-2 hover:bg-accent transition-colors"
          >
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">{nav.cta}</span>
          </a>
        </nav>
      </header>
    </>
  );
}
