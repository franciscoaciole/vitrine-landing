// src/components/Footer.tsx
import { product } from "@/config/product";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 md:px-12 py-10 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-3 justify-between t-eyebrow text-muted">
        <p>{product.footer.line}</p>
        <p>
          © {currentYear} {product.footer.owner}
        </p>
      </div>
    </footer>
  );
}
