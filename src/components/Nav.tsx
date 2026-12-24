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
    <>
    {/* Faixa escura atrás do menu: o texto que rola por baixo não briga com ele */}
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-background via-background/80 to-transparent"
    />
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
    </>
  );
}
