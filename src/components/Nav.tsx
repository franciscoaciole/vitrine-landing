// src/components/Nav.tsx
import { product } from "@/config/product";

const links = [
  { href: "#galeria", label: "Galeria" },
  { href: "#ficha", label: "Ficha técnica" },
  { href: "#diferenciais", label: "Por que este" },
];

export default function Nav() {
  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
      <nav
        aria-label="Navegação principal"
        className="glass flex items-center gap-2 rounded-full pl-5 pr-1.5 py-1.5 text-sm"
      >
        <a href="#topo" className="font-semibold tracking-tight mr-3">
          {product.shortName}
        </a>
        <ul className="hidden md:flex items-center gap-1 text-foreground/70">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 hover:text-foreground hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contato"
          className="ml-1 rounded-full bg-accent text-background font-semibold px-4 py-2 hover:brightness-110 transition"
        >
          Chamar no WhatsApp
        </a>
      </nav>
    </header>
  );
}
