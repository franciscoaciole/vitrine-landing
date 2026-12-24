// src/components/Marquee.tsx
import { product } from "@/config/product";

export default function Marquee() {
  const words = [
    ...product.highlights.items.map((item) => `${item.value} ${item.label}`),
    ...product.differentials.items.map((item) => item.title),
  ];
  const row = [...words, ...words];

  return (
    <div className="border-y border-line overflow-hidden" aria-hidden="true">
      <div className="marquee-track flex w-max gap-12 py-5 whitespace-nowrap t-eyebrow text-muted">
        {row.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center gap-12">
            {word}
            <span className="h-1 w-1 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
