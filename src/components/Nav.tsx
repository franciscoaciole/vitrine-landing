// src/components/Nav.tsx
import { product } from "@/config/product";

const links = [
  { href: "#galeria", label: "Galeria" },
  { href: "#ficha", label: "Ficha técnica" },
  { href: "#como-comprar", label: "Como comprar" },
  { href: "#duvidas", label: "Dúvidas" },
];

export default function Nav() {
  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
      <nav
        aria-label="Navegação principal"
        className="glass flex items-center gap-2 rounded-full pl-5 pr-1.5 py-1.5 text-[0.9rem]"
      >
        <a href="#topo" className="font-display font-semibold tracking-[-0.01em] mr-3">
          {product.shortName}
        </a>
        <ul className="hidden md:flex items-center gap-1 text-muted">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contato"
          className="ml-1 rounded-full bg-foreground text-background font-medium px-4 py-2 hover:bg-accent transition-colors"
        >
          Falar no WhatsApp
        </a>
      </nav>
    </header>
  );
}
