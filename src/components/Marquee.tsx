// src/components/Marquee.tsx
import { product } from "@/config/product";

export default function Marquee() {
  const words = [
    ...product.highlights.items.map((item) => `${item.value} ${item.label}`),
    ...product.differentials.items.map((item) => item.title),
  ];
  const row = [...words, ...words];

  return (
    <div className="border-y border-line bg-accent text-background overflow-hidden" aria-hidden="true">
      <div className="marquee-track flex w-max gap-10 py-3 whitespace-nowrap font-mono text-sm uppercase tracking-[0.2em]">
        {row.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center gap-10">
            {word}
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
