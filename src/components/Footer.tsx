// src/components/Footer.tsx
import { site } from "@/config/product";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 md:px-12 py-10 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-3 justify-between t-label text-muted">
        <p>{site.footer.line}</p>
        <p>
          © {currentYear} {site.footer.owner}
        </p>
      </div>
    </footer>
  );
}
