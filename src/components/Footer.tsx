// src/components/Footer.tsx
"use client";

import { useSite } from "@/components/ProductContext";
import Social from "@/components/Social";

export default function Footer() {
  const { footer } = useSite();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 md:px-12 py-10 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 md:items-center justify-between t-label text-muted">
        <p>{footer.line}</p>
        <div className="flex items-center gap-3">
          <p>
            © {currentYear} {footer.owner}
          </p>
          <Social />
        </div>
      </div>
    </footer>
  );
}
